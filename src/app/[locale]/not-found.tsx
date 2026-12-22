import { getTranslations } from "next-intl/server";
import { Scene, SCENE_KEYS, type SceneStrings } from "@/components/story/Scene";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations();
  const scene = Object.fromEntries(SCENE_KEYS.map((k) => [k, t(`story.scene.${k}`)])) as SceneStrings;
  return (
    <section className="nf" aria-labelledby="nf-title">
      <title>{t("meta.notFoundTitle")}</title>
      <div className="nf-bg" aria-hidden="true" />
      <div className="nf-inner">
        <div>
          <p className="nf-code">{t("notFound.eyebrow")}</p>
          <h1 id="nf-title">{t("notFound.title")}</h1>
          <p>{t("notFound.text")}</p>
          <div className="nf-actions">
            <Link href="/" className="btn btn-primary">{t("notFound.home")}</Link>
            <Link href={{ pathname: "/", hash: "contact" }} className="btn btn-secondary">{t("notFound.contact")}</Link>
          </div>
        </div>
        {/* The story's window, stuck at the wireframe stage: a page that was never built. */}
        <div className="nf-art">
          <Scene s={{ ...scene, emptyUrl: "404" }} state={2} />
        </div>
      </div>
    </section>
  );
}
