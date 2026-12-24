import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Todo } from "@/components/ui/Todo";

const STEPS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

/**
 * Process (brief §5E): a practical list, not a second story. The only nods to the story are the
 * 01 / 06 counter with six segments and the rail that fills while you scroll (section-motion.ts).
 */
export async function ProcessSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "process" });
  return (
    <section id="process" className="sec sec-matcha" aria-labelledby="process-title" data-process>
      <div className="container-x process-grid">
        <div className="process-aside">
          <div className="process-sticky">
            <p className="kicker">{t("kicker")}</p>
            <h2 id="process-title" className="sec-title">{t("title")}</h2>
            <p className="sec-text">{t("text")}</p>
            <p className="process-duration">
              <span>{t("duration")}: </span>
              <Todo id="project-duration">{t("todoDuration")}</Todo>
            </p>
            <div className="process-indicator" aria-hidden="true">
              <span><span data-p="count">01</span> / 06</span>
              <span className="story-segs">
                {STEPS.map((s) => <span key={s}><i data-p="seg" /></span>)}
              </span>
            </div>
          </div>
        </div>
        <div className="process-track">
          <div className="process-rail" aria-hidden="true"><i data-p="fill" /></div>
          <ol className="process-steps">
          {STEPS.map((s, i) => (
            <li key={s} className="pstep" data-p="step">
              <span className="pstep-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="pstep-title">{t(`steps.${s}.title`)}</h3>
              <dl className="pstep-dl">
                <div><dt>{t("happens")}</dt><dd>{t(`steps.${s}.happens`)}</dd></div>
                <div><dt>{t("receive")}</dt><dd>{t(`steps.${s}.receive`)}</dd></div>
                <div><dt>{t("need")}</dt><dd>{t(`steps.${s}.need`)}</dd></div>
              </dl>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
