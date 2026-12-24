import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { formProps } from "@/components/forms/form-props";
import { Todo } from "@/components/ui/Todo";

/** Contact (brief §5H): closing headline, the enquiry form, and direct ways to reach the founders. */
export async function ContactSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "contact" });
  const ta = await getTranslations({ locale, namespace: "a11y" });
  const props = await formProps(locale, "contact");
  return (
    <section id="contact" className="sec sec-sand ct" aria-labelledby="contact-title">
      <div className="container-x ct-grid">
        <div className="ct-intro">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="contact-title" className="sec-title">{t("title")}</h2>
          <p className="sec-text">{t("text")}</p>
          <div className="ct-direct">
            <p className="ct-label">{t("direct")}</p>
            <ul className="ct-links">
              <li>
                <a href={site.whatsapp} className="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">
                  WhatsApp · {site.phone}<span className="sr-only"> {ta("opensInNewTab")}</span>
                </a>
              </li>
              {site.email && (
                <li><a href={`mailto:${site.email}`} className="link-underline">{site.email}</a></li>
              )}
              {site.bookingUrl && (
                <li>
                  <a href={site.bookingUrl} className="link-underline" target="_blank" rel="noopener noreferrer">
                    {t("booking")}<span className="sr-only"> {ta("opensInNewTab")}</span>
                  </a>
                </li>
              )}
            </ul>
            <p className="ct-reply">
              <span className="ct-label">{t("replyTime")}: </span>
              <Todo id="reply-time">{t("replyTodo")}</Todo>
            </p>
          </div>
        </div>
        <div className="ct-form">
          <EnquiryForm {...props} />
        </div>
      </div>
    </section>
  );
}
