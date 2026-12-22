import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "@/components/brand/wordmark-path";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DUVEXA";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Per-language Open Graph image: the hero headline on sand, the story window on a matcha diagonal. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const title = t("title").replace(/<\/?em>/g, "");
  const serif = await readFile(join(process.cwd(), "src/assets/fonts/InstrumentSerif-Regular.ttf"));
  const [, , vbW, vbH] = WORDMARK_VIEWBOX.split(" ").map(Number);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#E6D9BF", position: "relative", fontFamily: "Serif" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="820,0 1200,0 1200,630 600,630" fill="#A8B88A" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 760 }}>
          <svg width={(vbW! / vbH!) * 30} height={30} viewBox={WORDMARK_VIEWBOX}>
            <path fill="#1C1F17" d={WORDMARK_PATH} />
          </svg>
          <div style={{ fontSize: locale === "de" ? 70 : 78, lineHeight: 1, color: "#1C1F17", letterSpacing: -1 }}>{title}</div>
          <div style={{ display: "flex", width: 120, height: 6, borderRadius: 3, background: "#2F4A2C" }} />
        </div>
        <div style={{ position: "absolute", right: 70, top: 150, width: 360, height: 330, display: "flex", flexDirection: "column", borderRadius: 18, background: "#F1E9D8", boxShadow: "0 30px 60px -20px rgba(28,31,23,.35)", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, height: 30, padding: "0 12px", background: "#EFE6D3", borderBottom: "1px solid rgba(28,31,23,.14)" }}>
            <div style={{ width: 9, height: 9, borderRadius: 9, background: "#D9C9A9" }} />
            <div style={{ width: 9, height: 9, borderRadius: 9, background: "#D9C9A9" }} />
            <div style={{ width: 9, height: 9, borderRadius: 9, background: "#D9C9A9" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", padding: 22, gap: 12 }}>
            <div style={{ width: 200, height: 22, borderRadius: 4, background: "#1C1F17" }} />
            <div style={{ width: 150, height: 22, borderRadius: 4, background: "#1C1F17" }} />
            <div style={{ width: 220, height: 8, borderRadius: 4, background: "rgba(28,31,23,.2)" }} />
            <div style={{ width: 96, height: 28, borderRadius: 14, background: "#2F4A2C" }} />
            <div style={{ height: 120, borderRadius: "60px 60px 10px 10px", background: "linear-gradient(170deg, #A8B88A, #93A574 60%, #2F4A2C 150%)" }} />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Serif", data: serif, style: "normal", weight: 400 }] },
  );
}
