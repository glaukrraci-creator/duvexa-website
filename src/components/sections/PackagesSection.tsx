import { getTranslations } from "next-intl/server";
import { carePlan, everyPackageIncludes, packages } from "@/content/packages";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Todo } from "@/components/ui/Todo";

const NUMBER_LOCALE: Record<Locale, string> = { en: "en-GB", de: "de-CH", sq: "sq-AL" };
const money = (n: number, currency: "CHF" | "EUR", locale: Locale) =>
  new Intl.NumberFormat(NUMBER_LOCALE[locale], { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

/** Packages with starting prices in CHF and EUR on every language (brief §5C). */
export async function PackagesSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "packages" });
  return (
    <section id="packages" className="sec sec-sand" aria-labelledby="packages-title">
      <div className="container-x">
        <header className="sec-head">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="packages-title" className="sec-title">{t("title")}</h2>
          <p className="sec-text">{t("text")}</p>
        </header>
        <ul className="pk-list">
          {packages.map((p) => (
            <li key={p.id} className="pk">
              <h3 className="pk-name">{p.name[locale]}</h3>
              <p className="pk-for">{p.forWhom[locale]}</p>
              <div className="pk-price">
                {p.price === "request" ? (
                  <p className="pk-amount">{t("onRequest")}</p>
                ) : (
                  <>
                    <p className="pk-from">{t("from")}</p>
                    {p.price.chf !== null && p.price.eur !== null ? (
                      <p className="pk-amount">
                        {money(p.price.chf, "CHF", locale)}
                        <span className="pk-alt"> · {money(p.price.eur, "EUR", locale)}</span>
                      </p>
                    ) : (
                      <p className="pk-amount pk-amount-todo">
                        <Todo id={`price-${p.id}`}>CHF · EUR: {t("todoPrice")}</Todo>
                      </p>
                    )}
                  </>
                )}
              </div>
              <ul className="checks">
                {p.includes.map((inc) => <li key={inc.en}>{inc[locale]}</li>)}
              </ul>
              <Link href={{ pathname: "/", hash: "contact" }} className="btn btn-secondary pk-cta">
                {p.id === "custom" ? t("ctaCustom") : t("cta", { name: p.name[locale] })}
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="pk-care">
          <h3 className="pk-care-name">{carePlan.name[locale]}</h3>
          <p className="pk-care-text">{t("careText")} {carePlan.includes[locale]}</p>
          <p className="pk-care-price">
            <span className="pk-from">{t("from")} </span>
            {money(carePlan.price.chf, "CHF", locale)}
            <span className="pk-alt"> · {money(carePlan.price.eur, "EUR", locale)} {t("perMonth")}</span>
          </p>
        </div>
        <div className="pk-notes">
          <p>{t("fixedNote")}</p>
          <p>
            <span className="pk-notes-label">{t("everyIncludes")}: </span>
            {everyPackageIncludes ? (
              everyPackageIncludes.map((x) => x[locale]).join(", ")
            ) : (
              <Todo id="package-includes">{t("todoIncludes")}</Todo>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
