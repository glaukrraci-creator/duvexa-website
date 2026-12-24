import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { SectionMotion } from "@/components/sections/SectionMotion";
import { ProjectLabel } from "@/components/work/ProjectLabel";
import { money } from "@/lib/money";
import { DesktopScreen, hasPhone, PhoneScreen } from "@/components/work/ProjectVisual";
import { getProject, projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(routing.locales, locale) || !project) return {};
  const t = await getTranslations({ locale, namespace: "work.labels" });
  const title = `${project.title} · ${t(project.type)}`;
  return {
    title,
    description: project.summary[locale],
    alternates: alternates(locale, `/work/${slug}`),
    openGraph: { title, description: project.summary[locale], url: `/${locale}/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(routing.locales, locale) || !project) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("work");
  const tHero = await getTranslations("hero");
  const tA11y = await getTranslations("a11y");

  const concept = project.type === "concept";
  const note = project.note?.[locale] ?? (concept ? t("conceptNote") : null);
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const extraShots = project.shots?.desktop.slice(1) ?? [];

  return (
    <>
      <article className="pd">
        <header className="pd-hero">
          <div className="pd-bg" aria-hidden="true" />
          <div className="container-x pd-hero-inner">
            <Link href={{ pathname: "/", hash: "work" }} className="pd-back link-underline">
              <span aria-hidden="true">← </span>{t("back")}
            </Link>
            <p className="wk-meta">
              <ProjectLabel type={project.type} locale={locale} />
              <span>{project.industry[locale]} · {project.location[locale]}</span>
            </p>
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-lede">{project.summary[locale]}</p>
            {project.liveUrl && (
              <a className="btn btn-primary" href={project.liveUrl[locale]} target="_blank" rel="noopener noreferrer">
                {t("live")} <span className="btn-arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> {tA11y("opensInNewTab")}</span>
              </a>
            )}
          </div>
          <div className="container-x">
            <h2 className="sr-only">{t("screens")}</h2>
            <div className={hasPhone(project) ? "pd-screens" : "pd-screens pd-screens-solo"}>
              <div className="pd-desk" data-settle="desk">
                <DesktopScreen project={project} locale={locale} sizes="(min-width: 64rem) 66vw, 92vw" eager />
              </div>
              {hasPhone(project) && (
                <div className="pd-phone" data-settle="phone">
                  <PhoneScreen project={project} locale={locale} sizes="(min-width: 64rem) 20vw, 34vw" />
                </div>
              )}
            </div>
            {extraShots.map((shot) => (
              <div className="pd-desk pd-desk-more" data-settle="desk" key={shot.src}>
                <DesktopScreen project={project} locale={locale} shot={shot} sizes="(min-width: 64rem) 66vw, 92vw" />
              </div>
            ))}
          </div>
        </header>

        <div className="sec sec-matcha pd-body">
          <div className="container-x">
            {note && (
              <aside className="pd-note">
                <p>{note}</p>
              </aside>
            )}
            <section className="pd-row" aria-labelledby="pd-start">
              <h2 id="pd-start">{t("starting")}</h2>
              <p>{project.problem[locale]}</p>
            </section>
            <section className="pd-row" aria-labelledby="pd-approach">
              <h2 id="pd-approach">{t("approach")}</h2>
              <p>{project.approach[locale]}</p>
            </section>
            <section className="pd-row" aria-labelledby="pd-features">
              <h2 id="pd-features">{concept && !project.built ? t("featuresConcept") : t("features")}</h2>
              <ul className="checks">
                {project.features.map((f) => <li key={f.en}>{f[locale]}</li>)}
              </ul>
            </section>
            <section className="pd-row" aria-labelledby="pd-tech">
              <h2 id="pd-tech">{concept && !project.built ? t("technologiesConcept") : t("technologies")}</h2>
              <ul className="chips">
                {project.technologies.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
            {project.pricing && (
              <section className="pd-row" aria-labelledby="pd-pricing">
                <h2 id="pd-pricing">{t("pricing")}</h2>
                <div>
                  <dl className="pd-prices">
                    {project.pricing.tiers.map((tier) => (
                      <div key={tier.label.en} className="pd-price">
                        <dt>{tier.label[locale]}</dt>
                        <dd>
                          {tier.amount === null ? (
                            <strong>{tier.unit[locale]}</strong>
                          ) : (
                            <>
                              <strong>{money(tier.amount, project.pricing!.currency, locale)}</strong> <span>{tier.unit[locale]}</span>
                            </>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {project.pricing.notes.map((n) => <p key={n.en} className="pd-price-note">{n[locale]}</p>)}
                </div>
              </section>
            )}
          </div>
        </div>

        <section className="sec sec-sand pd-cta" aria-labelledby="pd-cta-title">
          <div className="container-x">
            <h2 id="pd-cta-title" className="sec-title">{t("ctaTitle")}</h2>
            <p className="sec-text">{t("ctaText")}</p>
            <div className="pd-cta-actions">
              <Link href={{ pathname: "/", hash: "contact" }} className="btn btn-primary">
                {tHero("primaryCta")} <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/review" className="btn btn-secondary">{tHero("secondaryCta")}</Link>
            </div>
            <Link href={`/work/${next.slug}`} className="pd-next">
              <span className="pd-next-label">{t("next")}</span>
              <span className="pd-next-title">{next.title} <span className="btn-arrow" aria-hidden="true">→</span></span>
            </Link>
          </div>
        </section>
      </article>
      <SectionMotion />
    </>
  );
}
