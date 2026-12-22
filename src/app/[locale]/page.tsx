import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Story } from "@/components/story/Story";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: { absolute: t("homeTitle") },
    description: t("homeDescription"),
    alternates: alternates(locale),
    openGraph: { title: t("homeTitle"), description: t("homeDescription"), url: `/${locale}` },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("work");

  return (
    <>
      <Story />
      {/* [Phase 3] Services, Work and Process replace this placeholder. Anchors for the nav live here until then. */}
      <section id="work" className="placeholder-section" aria-labelledby="work-title">
        <div className="container-x">
          <h2 id="work-title">{t("title")}</h2>
          <p>{t("placeholder")}</p>
          <span id="services" /><span id="process" /><span id="about" /><span id="contact" />
        </div>
      </section>
    </>
  );
}
