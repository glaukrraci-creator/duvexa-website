import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "de", "sq"],
  defaultLocale: "en",
  localePrefix: "always",
  // English is the default; we do not guess from the browser language (predictable URLs, clean SEO).
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
