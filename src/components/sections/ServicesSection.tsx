import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { ServiceList, type ServiceItem } from "./ServiceList";

const SERVICE_IDS = ["design", "development", "redesign", "ecommerce", "booking", "seo", "uiux"] as const;

/** Services (brief §5C): seven expanding rows. */
export async function ServicesSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "services" });
  const items: ServiceItem[] = SERVICE_IDS.map((id) => ({
    id,
    name: t(`items.${id}.name`),
    short: t(`items.${id}.short`),
    text: t(`items.${id}.text`),
    points: t.raw(`items.${id}.points`) as string[],
  }));
  return (
    <section id="services" className="sec sec-matcha" aria-labelledby="services-title">
      <div className="container-x">
        <header className="sec-head">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="services-title" className="sec-title">{t("title")}</h2>
          <p className="sec-text">{t("text")}</p>
        </header>
        <ServiceList items={items} includesLabel={t("includes")} />
      </div>
    </section>
  );
}
