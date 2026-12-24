import type { Locale } from "@/i18n/routing";

const NUMBER_LOCALE: Record<Locale, string> = { en: "en-GB", de: "de-CH", sq: "sq-AL" };

/** A whole-number price in the visitor's language, e.g. "CHF 1'790" (de) or "1790 CHF" (sq). */
export const money = (n: number, currency: "CHF" | "EUR", locale: Locale) =>
  new Intl.NumberFormat(NUMBER_LOCALE[locale], { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
