import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { MotionRoot } from "@/components/layout/MotionRoot";
import { Nav } from "@/components/layout/Nav";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";
import { instrument, inter } from "@/lib/fonts";
import { OG_LOCALE } from "@/lib/metadata";

// Runs before first paint: motion is enabled only with JS, no reduced-motion preference, and enough height.
const MOTION_SCRIPT = `try{var d=document.documentElement;d.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&innerHeight>=480)d.classList.add('motion-ok')}catch(e){}`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#E6D9BF",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: t("homeTitle"), template: "%s · DUVEXA" },
    description: t("homeDescription"),
    applicationName: "DUVEXA",
    openGraph: { siteName: "DUVEXA", type: "website", locale: OG_LOCALE[locale] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("a11y");
  // Client components (Nav, LanguageSwitcher) only use these namespaces; everything else stays on the server.
  const all = await getMessages();
  const clientMessages = { a11y: all.a11y, nav: all.nav, languages: all.languages };

  return (
    <html lang={locale} className={`${inter.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <a href="#main" className="skip-link">{t("skipToContent")}</a>
          <Nav />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
          <MotionRoot />
          <Cursor />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
