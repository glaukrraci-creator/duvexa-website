import { getTranslations } from "next-intl/server";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

const ITEMS = ["work", "services", "process", "about", "contact"] as const;

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="footer">
      <div className="container-x">
        <div className="footer-grid">
          <div className="footer-brand">
            <Wordmark title="DUVEXA" />
            <p className="footer-tagline">{t("footer.tagline")}</p>
          </div>
          <nav aria-label={t("a11y.footerNav")}>
            <h2>{t("footer.navTitle")}</h2>
            <ul>
              {ITEMS.map((k) => (
                <li key={k}><Link href={{ pathname: "/", hash: k }} className="link-underline">{t(`nav.${k}`)}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>{t("footer.contactTitle")}</h2>
            <ul>
              {site.email && (
                <li><a href={`mailto:${site.email}`} className="link-underline">{site.email}</a></li>
              )}
              <li>
                <a href={site.whatsapp} className="link-underline" target="_blank" rel="noopener noreferrer">
                  {t("footer.whatsapp")} · {site.phone} <span className="sr-only">{t("a11y.opensInNewTab")}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t("footer.rights", { year: new Date().getFullYear() })}</p>
          <div className="footer-legal">
            <Link href="/imprint" className="link-underline">{t("footer.imprint")}</Link>
            <Link href="/privacy" className="link-underline">{t("footer.privacy")}</Link>
          </div>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
