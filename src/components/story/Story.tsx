import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Scene, SCENE_KEYS, type SceneStrings } from "./Scene";
import { StoryStills } from "./StoryStills";
import { StoryMotion } from "./StoryMotion";

const STEPS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;
// Background order of the six steps: sand → matcha → sand … (the 50/50 balance appears in the hero too).
const WIPES = [
  { color: "matcha", from: "left" },
  { color: "sand", from: "right" },
  { color: "matcha", from: "left" },
  { color: "sand", from: "right" },
  { color: "matcha", from: "left" },
] as const;

export async function Story() {
  const t = await getTranslations();
  const scene = Object.fromEntries(SCENE_KEYS.map((k) => [k, t(`story.scene.${k}`)])) as SceneStrings;
  const step = (k: (typeof STEPS)[number]) => ({ title: t(`story.steps.${k}.title`), text: t(`story.steps.${k}.text`) });

  return (
    <>
      <section id="story" className="story" data-story aria-labelledby="hero-title">
        <div className="story-pin">
          <div className="story-bg" aria-hidden="true">
            {WIPES.map((w, i) => (
              <div key={i} className="story-wipe" data-color={w.color} data-from={w.from} data-s="wipe" />
            ))}
          </div>

          <div className="story-copy">
            <div className="story-indicator" aria-hidden="true">
              <span><span data-s="count">01</span> / 06</span>
              <span className="story-segs">
                {STEPS.map((k) => (
                  <span key={k}><i data-s="seg" /></span>
                ))}
              </span>
              <span className="story-caption">{t("hero.caption")}</span>
            </div>

            <div className="story-hero" data-s="hero">
              <h1 id="hero-title" className="story-h1">
                {t.rich("hero.title", { em: (chunks) => <em>{chunks}</em> })}
              </h1>
              <p className="story-lede">{t("hero.text")}</p>
              <div className="story-ctas">
                <Link href={{ pathname: "/", hash: "contact" }} className="btn btn-primary">
                  {t("hero.primaryCta")} <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
                <Link href="/review" className="btn btn-secondary">{t("hero.secondaryCta")}</Link>
              </div>
              <a href="#work" className="story-skip link-underline">{t("hero.skip")} <span aria-hidden="true">↓</span></a>
            </div>

            <ol className="story-steps" aria-label={t("story.label")}>
              {STEPS.slice(1).map((k) => {
                const s = step(k);
                return (
                  <li key={k} className="story-step" data-s="step">
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="story-stage">
            <Scene s={scene} />
          </div>
        </div>
        <StoryMotion />
      </section>

      {/* Reduced motion / no JavaScript: the same six steps as static stills. */}
      <section className="story-stills" aria-label={t("story.label")}>
        <StoryStills scene={scene} steps={STEPS.map((k) => step(k))} />
        <noscript>
          <ol>
            {STEPS.map((k, i) => {
              const s = step(k);
              return (
                <li key={k} className="still still-text">
                  <div>
                    <p className="still-label">0{i + 1} / 06</p>
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </noscript>
      </section>
    </>
  );
}
