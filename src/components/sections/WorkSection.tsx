import { getTranslations } from "next-intl/server";
import { projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ProjectLabel } from "@/components/work/ProjectLabel";
import { ProjectVisual } from "@/components/work/ProjectVisual";

/** Selected work (brief §5D): every project from projects.ts, alternating sides, each linking to its detail page. */
export async function WorkSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "work" });
  return (
    <section id="work" className="sec sec-sand" aria-labelledby="work-title">
      <div className="container-x">
        <header className="sec-head">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="work-title" className="sec-title">{t("title")}</h2>
          <p className="sec-text">{t("text")}</p>
        </header>
        <ol className="wk-list">
          {projects.map((p, i) => (
            <li key={p.slug} className="wk" data-flip={i % 2 === 1 ? "true" : undefined}>
              <ProjectVisual project={p} locale={locale} />
              <div className="wk-body">
                <p className="wk-meta">
                  <ProjectLabel type={p.type} locale={locale} />
                  <span>{p.industry[locale]} · {p.location[locale]}</span>
                </p>
                <h3 className="wk-title">
                  <Link href={`/work/${p.slug}`} className="wk-link">{p.title}</Link>
                </h3>
                <p className="wk-sum">{p.summary[locale]}</p>
                <span className="wk-more" aria-hidden="true">
                  {t("view")} <span className="btn-arrow">→</span>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
