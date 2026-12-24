import { getTranslations } from "next-intl/server";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { Todo } from "@/components/ui/Todo";

const initials = (name: string) => name.split(" ").map((p) => p[0]).join("");

/**
 * About (brief §5F): an honest studio story and the two co-founders, shown side by side with the same title.
 * Photos and bios are clearly marked placeholders until the founders supply them (never stock photos).
 */
export async function AboutSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "about" });
  const how = t.raw("how") as string[];
  return (
    <section id="about" className="sec sec-sand" aria-labelledby="about-title">
      <div className="container-x">
        <header className="sec-head">
          <p className="kicker">{t("kicker")}</p>
          <h2 id="about-title" className="sec-title">{t("title")}</h2>
          <p className="sec-text">{t("intro")}</p>
        </header>

        <div className="ab-grid">
          <div className="ab-block">
            <h3 className="ab-h">{t("howTitle")}</h3>
            <ul className="checks">
              {how.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="ab-block">
            <h3 className="ab-h">{t("whyTitle")}</h3>
            <p><Todo id="studio-story">{t("whyTodo")}</Todo></p>
          </div>
        </div>

        <h3 className="ab-h ab-founders-title">{t("foundersTitle")}</h3>
        <ul className="ab-founders">
          {site.founders.map((name) => (
            <li key={name} className="ab-founder">
              <div className="ab-photo" aria-hidden="true">
                <span>{initials(name)}</span>
              </div>
              <div>
                <p className="ab-name">{name}</p>
                <p className="ab-role">{t("role")}</p>
                <p className="ab-bio"><Todo id={`bio-${initials(name).toLowerCase()}`}>{t("bioTodo")}</Todo></p>
                <p className="ab-bio"><Todo id={`photo-${initials(name).toLowerCase()}`}>{t("photoTodo")}</Todo></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
