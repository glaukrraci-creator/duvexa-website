/**
 * Form fields and validation, shared by the browser (instant feedback) and the server action
 * (the source of truth). Errors are codes; the UI turns them into translated messages (messages.form.errors).
 */

export type ErrorCode = "required" | "email" | "url" | "message" | "consent" | "tooLong";
export type FormKind = "contact" | "review";

export const SERVICE_IDS = ["design", "development", "redesign", "ecommerce", "booking", "seo", "uiux", "notSure"] as const;
export const BUDGET_IDS = ["b1", "b2", "b3", "b4", "b5"] as const;

export const CONTACT_FIELDS = ["name", "email", "company", "website", "service", "budget", "message", "consent"] as const;
export const REVIEW_FIELDS = ["url", "name", "email", "consent"] as const;

export type Values = Record<string, string>;
export type Errors = Partial<Record<string, ErrorCode>>;

const MAX: Record<string, number> = { name: 120, email: 200, company: 160, website: 300, url: 300, message: 4000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// A domain with at least one dot, optionally with protocol and path: "example.ch", "https://www.example.com/de".
const URL_LIKE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;

export function validate(kind: FormKind, v: Values): Errors {
  const e: Errors = {};
  const req = (k: string) => {
    if (!v[k]?.trim()) e[k] = "required";
  };
  for (const [k, max] of Object.entries(MAX)) if ((v[k] ?? "").length > max) e[k] = "tooLong";

  req("name");
  if (!e.email) {
    if (!v.email?.trim()) e.email = "required";
    else if (!EMAIL.test(v.email.trim())) e.email = "email";
  }
  if (v.consent !== "on") e.consent = "consent";

  if (kind === "contact") {
    if (v.website?.trim() && !e.website && !URL_LIKE.test(v.website.trim())) e.website = "url";
    if (!e.message) {
      if (!v.message?.trim()) e.message = "required";
      else if (v.message.trim().length < 20) e.message = "message";
    }
    if (v.service && !(SERVICE_IDS as readonly string[]).includes(v.service)) e.service = "required";
    if (v.budget && !(BUDGET_IDS as readonly string[]).includes(v.budget)) e.budget = "required";
  } else if (!e.url) {
    if (!v.url?.trim()) e.url = "required";
    else if (!URL_LIKE.test(v.url.trim())) e.url = "url";
  }
  return e;
}

/** Result of a form submission, returned by the server action. */
export type FormResult =
  | { status: "idle" }
  | { status: "invalid"; errors: Errors; values: Values }
  | { status: "sent" }
  | { status: "fallback"; values: Values }
  | { status: "rate-limited"; values: Values }
  | { status: "error"; values: Values };
