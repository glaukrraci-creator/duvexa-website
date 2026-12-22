"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** EN · DE · SQ, keeping the current page. Short codes visible, full language names for assistive tech. */
export function LanguageSwitcher({ className = "lang", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <nav className={className} aria-label={t("a11y.language")}>
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          onClick={onNavigate}
        >
          {l.toUpperCase()}
          <span className="sr-only"> {t(`languages.${l}`)}</span>
        </Link>
      ))}
    </nav>
  );
}
