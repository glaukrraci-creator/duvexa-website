import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

/** Canonical + hreflang alternates for a path that exists in every locale (path without the locale prefix). */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`]));
  return {
    canonical: `/${locale}${path}`,
    languages: { ...languages, "x-default": `/${routing.defaultLocale}${path}` },
  };
}

export const OG_LOCALE: Record<Locale, string> = { en: "en_GB", de: "de_CH", sq: "sq_AL" };
