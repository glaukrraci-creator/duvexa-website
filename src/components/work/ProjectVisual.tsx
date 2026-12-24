import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Project, Shot } from "@/content/projects";
import { BrowserFrame, PhoneFrame } from "./frames";
import { DesktopMock, MobileMock } from "./SiteMockup";

const domainOf = (p: Project) => p.mockup?.domain ?? (p.liveUrl ? new URL(p.liveUrl.en).host : p.slug);

/** One desktop screen as the project's main image: a real screenshot, or the concept mock-up. */
export async function DesktopScreen({ project, locale, shot, sizes, eager }: { project: Project; locale: Locale; shot?: Shot; sizes: string; eager?: boolean }) {
  const t = await getTranslations({ locale, namespace: "work" });
  const s = shot ?? project.shots?.desktop[0];
  return (
    <BrowserFrame domain={domainOf(project)}>
      {s ? (
        <Image src={s.src} width={s.width} height={s.height} alt={s.alt[locale]} sizes={sizes} className="frame-img" {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})} />
      ) : project.mockup ? (
        <div role="img" aria-label={t("mockDesktop", { title: project.title })} className="frame-mock">
          <DesktopMock m={project.mockup} locale={locale} />
        </div>
      ) : null}
    </BrowserFrame>
  );
}

export async function PhoneScreen({ project, locale, shot, sizes }: { project: Project; locale: Locale; shot?: Shot; sizes: string }) {
  const t = await getTranslations({ locale, namespace: "work" });
  const s = shot ?? project.shots?.mobile[0];
  return (
    <PhoneFrame domain={domainOf(project)}>
      {s ? (
        <Image src={s.src} width={s.width} height={s.height} alt={s.alt[locale]} sizes={sizes} className="frame-img frame-img-top" />
      ) : project.mockup ? (
        <div role="img" aria-label={t("mockMobile", { title: project.title })} className="frame-mock">
          <MobileMock m={project.mockup} locale={locale} />
        </div>
      ) : null}
    </PhoneFrame>
  );
}

/** True when the project has something to show in a phone window (a phone screenshot or a mock-up). */
export const hasPhone = (p: Project) => Boolean(p.mockup || p.shots?.mobile.length);

/** Card visual: desktop window with the phone-width window overlapping it, as in step 5 of the story. */
export async function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className={hasPhone(project) ? "pv" : "pv pv-solo"}>
      <div className="pv-desk" data-settle="desk">
        <DesktopScreen project={project} locale={locale} sizes="(min-width: 64rem) 50vw, 86vw" />
      </div>
      {hasPhone(project) && (
        <div className="pv-phone" data-settle="phone">
          <PhoneScreen project={project} locale={locale} sizes="(min-width: 64rem) 13vw, 26vw" />
        </div>
      )}
    </div>
  );
}
