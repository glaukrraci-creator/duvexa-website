"use server";

import { headers } from "next/headers";
import { CONTACT_FIELDS, REVIEW_FIELDS, validate, type FormKind, type FormResult, type Values } from "@/lib/forms";

/**
 * Contact and review forms (brief §3, §5H, §5I).
 * Order: honeypot → server validation → rate limit → send with Resend, or tell the visitor to use WhatsApp
 * while the Resend keys are not set (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL in .env.local).
 */

const HONEYPOT = "fax_number";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
// Best effort: per server instance. On Vercel each instance keeps its own count; enough against casual abuse.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function read(fd: FormData, fields: readonly string[]): Values {
  const v: Values = {};
  for (const f of fields) v[f] = String(fd.get(f) ?? "").trim();
  return v;
}

async function sendMail(kind: FormKind, v: Values, locale: string): Promise<"sent" | "fallback" | "error"> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) return "fallback";

  const fields = (kind === "contact" ? CONTACT_FIELDS : REVIEW_FIELDS).filter((f) => f !== "consent");
  const text = [...fields.map((f) => `${f}: ${v[f] || "-"}`), `language: ${locale}`, "consent: yes"].join("\n");
  const subject = kind === "contact" ? `New enquiry from ${v.name}` : `Website review request: ${v.url}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: v.email, subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? "sent" : "error";
  } catch {
    return "error";
  }
}

async function handle(kind: FormKind, fd: FormData): Promise<FormResult> {
  const values = read(fd, kind === "contact" ? CONTACT_FIELDS : REVIEW_FIELDS);
  // A filled honeypot means a bot: pretend success and drop it.
  if (String(fd.get(HONEYPOT) ?? "") !== "") return { status: "sent" };

  const errors = validate(kind, values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  if (rateLimited(`${kind}:${ip}`)) return { status: "rate-limited", values };

  const locale = String(fd.get("locale") ?? "en");
  const result = await sendMail(kind, values, locale);
  if (result === "sent") return { status: "sent" };
  return { status: result, values };
}

export async function submitContact(_prev: FormResult, fd: FormData): Promise<FormResult> {
  return handle("contact", fd);
}

export async function submitReview(_prev: FormResult, fd: FormData): Promise<FormResult> {
  return handle("review", fd);
}
