import { getTranslations } from "next-intl/server";
import type { LegalSection } from "@/content/legal";
import type { Locale } from "@/i18n/routing";
import { Todo } from "@/components/ui/Todo";

/** Imprint / privacy layout. Always shows the draft notice until the founders have reviewed the text. */
export async function LegalPage({ locale, title, sections }: { locale: Locale; title: string; sections: LegalSection[] }) {
  const t = await getTranslations({ locale, namespace: "legal" });
  return (
    <article className="sec sec-sand legal">
      <div className="container-x legal-inner">
        <p className="legal-draft" role="note">
          <span className="tag">{t("draft")}</span> {t("draftNote")}
        </p>
        <h1 className="sec-title">{title}</h1>
        {sections.map((s) => (
          <section key={s.id} className="legal-sec" aria-labelledby={`legal-${s.id}`}>
            <h2 id={`legal-${s.id}`}>{s.h[locale]}</h2>
            {s.p.map((p) => <p key={p.en}>{p[locale]}</p>)}
            {s.todo && <p><Todo id={`legal-${s.id}`}>{s.todo[locale]}</Todo></p>}
          </section>
        ))}
      </div>
    </article>
  );
}
