import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { ProjectType } from "@/content/projects";

/** The honesty label: "Concept project" / "Live demo" / "Client project", always shown with a project. */
export async function ProjectLabel({ type, locale }: { type: ProjectType; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "work.labels" });
  return (
    <span className="tag" data-type={type}>
      {t(type)}
    </span>
  );
}
