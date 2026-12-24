import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { BUDGET_IDS, SERVICE_IDS, type FormKind } from "@/lib/forms";
import type { FormLabels, Option } from "./EnquiryForm";

/** Everything the client form needs, translated on the server (keeps all messages out of the client bundle). */
export async function formProps(locale: Locale, kind: FormKind) {
  const t = await getTranslations({ locale, namespace: "form" });
  const ts = await getTranslations({ locale, namespace: "services.items" });
  const ta = await getTranslations({ locale, namespace: "a11y" });
  const labels: FormLabels = {
    name: t("name"), email: t("email"), company: t("company"), website: t("website"), service: t("service"),
    budget: t("budget"), message: t("message"), url: t("url"), optional: t("optional"), choose: t("choose"),
    honeypot: t("honeypot"), submit: kind === "contact" ? t("submitContact") : t("submitReview"), sending: t("sending"),
    errors: t.raw("errors") as Record<string, string>,
    sentTitle: kind === "contact" ? t("sentTitle") : t("reviewSentTitle"),
    sentText: kind === "contact" ? t("sentText") : t("reviewSentText"),
    fallbackTitle: t("fallbackTitle"), fallbackText: t("fallbackText"), fallbackCta: t("fallbackCta"),
    errorText: t("errorText"), rateLimited: t("rateLimited"),
    waGreeting: kind === "contact" ? t("waGreeting") : t("waReview"),
    opensInNewTab: ta("opensInNewTab"),
  };
  const services: Option[] = SERVICE_IDS.map((id) => ({ id, label: id === "notSure" ? t("notSure") : ts(`${id}.name`) }));
  const budgets: Option[] = BUDGET_IDS.map((id) => ({ id, label: t(`budgets.${id}`) }));
  const consent = t.rich("consent", {
    link: (chunks) => <Link href="/privacy" className="link-underline">{chunks}</Link>,
  });
  return { kind, locale, labels, services, budgets, consent, whatsapp: site.whatsapp };
}
