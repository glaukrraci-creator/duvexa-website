import { test } from "@playwright/test";
import { storyAt, storyReady } from "./helpers";

/** Visual record for the phase report: every story step, 3 viewports, EN + DE (+ SQ hero). Run: npm run shots */
const PHASE = process.env.PHASE ?? "2";
const DIR = `docs/screenshots/phase-${PHASE}`;
const VIEWPORTS = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];
const STEPS = [0, 0.95, 1.95, 3.0, 3.95, 5.0];

for (const vp of VIEWPORTS) {
  for (const locale of ["en", "de", "sq"]) {
    test(`story ${locale} ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`/${locale}`);
      await storyReady(page);
      const steps = locale === "sq" ? [0] : STEPS;
      for (const [i, t] of steps.entries()) {
        await storyAt(page, t);
        await page.mouse.move(-10, -10);
        await page.screenshot({ path: `${DIR}/${locale}-${vp.name}-step${i + 1}.png` });
      }
    });
  }

  test(`page parts en ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/en");
    await storyReady(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${DIR}/en-${vp.name}-footer.png` });
    await page.goto("/de/does-not-exist");
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${DIR}/de-${vp.name}-404.png` });
    if (vp.width < 1024) {
      await page.goto("/de");
      await page.getByRole("button", { name: "Menü öffnen" }).click();
      await page.mouse.move(-10, -10);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${DIR}/de-${vp.name}-menu.png` });
    }
  });

  test(`reduced motion en ${vp.name}`, async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    await page.goto("/en");
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${DIR}/en-${vp.name}-reduced-motion.png`, fullPage: true });
    await ctx.close();
  });
}
