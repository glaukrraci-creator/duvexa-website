import { test } from "@playwright/test";
import { storyAt, storyReady } from "./helpers";

/** Visual record for the phase report: every story step, 3 viewports, EN + DE (+ SQ hero). Run: npm run shots */
const PHASE = process.env.PHASE ?? "4";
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

/* Phase 3: home sections and project pages. Run: npx playwright test --project=shots --grep "sections|project" */
const SECTIONS = ["work", "services", "packages", "process", "about", "faq", "contact"];

/** Tall captures render beyond the viewport: hide fixed UI (nav, off-screen skip link) and load every lazy image first. */
async function prepareTallCapture(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
  });
  await page.addStyleTag({ content: ".nav, .skip-link { visibility: hidden !important; } /* element captures taller than the viewport: render skipped sections */ #work, #services, #packages, #process, #about, #faq { content-visibility: visible !important; }" });
}
for (const vp of VIEWPORTS) {
  for (const locale of ["en", "de", "sq"]) {
    if (locale === "sq" && vp.name !== "390") continue;
    test(`sections ${locale} ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`/${locale}`);
      await storyReady(page);
      await page.locator("#services .svc-head").first().click();
      await prepareTallCapture(page);
      for (const id of SECTIONS) {
        const el = page.locator(`#${id}`);
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(900);
        await page.mouse.move(-10, -10);
        await el.screenshot({ path: `${DIR}/${locale}-${vp.name}-${id}.png` });
      }
    });

    for (const slug of locale === "sq" ? ["octadent", "volthalde", "hr-portal"] : ["octadent", "garage-talgrund", "flussberg-haustechnik", "zahnpraxis-weidblick", "volthalde", "hr-portal"]) {
      test(`project ${locale} ${vp.name} ${slug}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`/${locale}/work/${slug}`);
        await page.evaluate(() => window.dispatchEvent(new Event("pointerdown")));
        await page.waitForTimeout(800);
        await page.screenshot({ path: `${DIR}/${locale}-${vp.name}-project-${slug}-top.png` });
        // Scroll through so every window has settled and loaded, then record the whole page.
        await prepareTallCapture(page);
        await page.waitForTimeout(900);
        await page.screenshot({ path: `${DIR}/${locale}-${vp.name}-project-${slug}-full.png`, fullPage: true });
      });
    }

    for (const path of ["review", "imprint", "privacy"]) {
      if (locale === "sq" && path !== "review") continue;
      test(`page ${locale} ${vp.name} ${path}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`/${locale}/${path}`);
        await page.screenshot({ path: `${DIR}/${locale}-${vp.name}-${path}-top.png` });
        await prepareTallCapture(page);
        await page.screenshot({ path: `${DIR}/${locale}-${vp.name}-${path}-full.png`, fullPage: true });
      });
    }

    // Form states: client-side errors after an empty submit, and the WhatsApp fallback (no Resend keys in tests).
    if (locale !== "sq") {
      test(`form states ${locale} ${vp.name}`, async ({ page }) => {
        await page.setExtraHTTPHeaders({ "x-forwarded-for": `203.0.113.${vp.width % 250}${locale === "de" ? 1 : 2}` });
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`/${locale}/review`);
        await page.addStyleTag({ content: ".nav, .skip-link, .cursor { visibility: hidden !important; }" });
        await page.getByRole("button", { name: /review|Analyse/i }).click();
        await page.mouse.move(-10, -10);
        await page.waitForTimeout(600);
        await page.locator(".rv-form").screenshot({ path: `${DIR}/${locale}-${vp.name}-form-errors.png` });
        await page.locator('input[name="url"]').fill("example-business.ch");
        await page.locator('input[name="name"]').fill("Test Person");
        await page.locator('input[name="email"]').fill("test@example.com");
        await page.locator('input[name="consent"]').check();
        await page.getByRole("button", { name: /review|Analyse/i }).click();
        await page.locator(".form-result").waitFor();
        await page.mouse.move(-10, -10);
        await page.waitForTimeout(400);
        await page.locator(".rv-form").screenshot({ path: `${DIR}/${locale}-${vp.name}-form-fallback.png` });
      });
    }
  }
}
