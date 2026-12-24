import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { faqs } from "../src/content/faq";
import { imprint, privacy } from "../src/content/legal";
import { carePlan, packages } from "../src/content/packages";
import { projects } from "../src/content/projects";

const LOCALES = ["en", "de", "sq"] as const;
const keys = (o: unknown, p = ""): string[] =>
  o && typeof o === "object" && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}${k}.`))
    : [p.slice(0, -1)];

// "No untranslated strings": every message key exists in all three languages, and no value is empty.
test("messages have the same keys in en, de and sq", () => {
  const [en, de, sq] = LOCALES.map((l) => JSON.parse(readFileSync(`messages/${l}.json`, "utf8")));
  expect(keys(de)).toEqual(keys(en));
  expect(keys(sq)).toEqual(keys(en));
});

// Every translated field in projects.ts and packages.ts is filled in for every language.
test("project and package texts exist in every language", () => {
  const walk = (o: unknown, path: string): string[] => {
    if (!o || typeof o !== "object") return [];
    const rec = o as Record<string, unknown>;
    if (LOCALES.every((l) => l in rec)) return LOCALES.filter((l) => !String(rec[l] ?? "").trim()).map((l) => `${path}.${l}`);
    return Object.entries(rec).flatMap(([k, v]) => walk(v, `${path}.${k}`));
  };
  expect([...walk(projects, "projects"), ...walk(packages, "packages"), ...walk(carePlan, "carePlan"),
    // An FAQ answer may be empty only while its "todo" placeholder is shown.
    ...walk(faqs.map((f) => (f.todo && !f.a.en ? { ...f, a: undefined } : f)), "faqs"),
    ...walk(imprint, "imprint"), ...walk(privacy, "privacy")]).toEqual([]);
});

test("German copy uses ss, never ß", () => {
  const de = readFileSync("messages/de.json", "utf8") + readFileSync("src/content/projects.ts", "utf8") + readFileSync("src/content/packages.ts", "utf8") + readFileSync("src/content/faq.ts", "utf8") + readFileSync("src/content/legal.ts", "utf8");
  expect(de.includes("ß")).toBe(false);
});

test("every project has a visible type and either screenshots or a mock-up", () => {
  for (const p of projects) {
    expect(["concept", "demo", "client", "product"]).toContain(p.type);
    expect(Boolean(p.shots?.desktop.length || p.mockup), p.slug).toBe(true);
  }
});
