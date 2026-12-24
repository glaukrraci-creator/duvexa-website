import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { formProps } from "@/components/forms/form-props";
import { Todo } from "@/components/ui/Todo";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/metadata";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "review" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternates(locale, "/review"),
    openGraph: { title: t("metaTitle"), description: t("metaDescription"), url: `/${locale}/review` },
  };
}

/** Free website review (brief §5I): what the visitor receives, and a short form sent like the contact form. */
export default async function ReviewPage({ params }: Params) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "review" });
  const props = await formProps(locale, "review");
  const points = t.raw("points") as string[];
  return (
    <article className="sec sec-sand rv">
      <div className="container-x rv-grid">
        <div className="rv-intro">
          <p className="kicker">{t("kicker")}</p>
          <h1 className="sec-title">{t("title")}</h1>
          <p className="sec-text">{t("lede")}</p>
          <h2 className="rv-h">{t("whatTitle")}</h2>
          <ul className="checks">
            {points.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p className="rv-free">{t("free")}</p>
          <p className="rv-when">
            <span className="ct-label">{t("when")}: </span>
            <Todo id="review-delivery">{t("whenTodo")}</Todo>
          </p>
        </div>
        <section className="rv-form" aria-labelledby="rv-form-title">
          <h2 id="rv-form-title" className="rv-h">{t("formTitle")}</h2>
          <EnquiryForm {...props} />
        </section>
      </div>
    </article>
  );
}
