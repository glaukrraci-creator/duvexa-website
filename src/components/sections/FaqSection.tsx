import { getTranslations } from "next-intl/server";
import { faqs } from "@/content/faq";
import type { Locale } from "@/i18n/routing";
import { Todo } from "@/components/ui/Todo";
import { FaqList } from "./FaqList";

/** FAQ (brief §5G) with FAQPage structured data for the questions that already have a full answer. */
export async function FaqSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "faq" });
  const answered = faqs.filter((f) => !f.todo);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: answered.map((f) => ({
      "@type": "Question",
      name: f.q[locale],
      acceptedAnswer: { "@type": "Answer", text: f.a[locale] },
    })),
  };
  return (
    <section id="faq" className="sec sec-matcha" aria-labelledby="faq-title">
      <div className="container-x">
        <header className="sec-head">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="faq-title" className="sec-title">{t("title")}</h2>
          <p className="sec-text">{t("text")}</p>
        </header>
        <FaqList
          items={faqs.map((f) => ({
            id: f.id,
            q: f.q[locale],
            a: (
              <>
                {f.a[locale] && <p>{f.a[locale]}</p>}
                {f.todo && <p><Todo id={`faq-${f.id}`}>{f.todo[locale]}</Todo></p>}
              </>
            ),
          }))}
        />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
