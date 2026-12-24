import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { SectionMotion } from "@/components/sections/SectionMotion";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";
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
  // Sand and matcha alternate section by section (arrangement 1). The story ends on matcha.
  return (
    <>
      <Story />
      <WorkSection locale={locale} />
      <ServicesSection locale={locale} />
      <PackagesSection locale={locale} />
      <ProcessSection locale={locale} />
      <AboutSection locale={locale} />
      <FaqSection locale={locale} />
      <ContactSection locale={locale} />
      <SectionMotion />
    </>
  );
}
