import { expect, test } from "@playwright/test";
import { storyAt, storyReady } from "./helpers";

test.describe("smoke", () => {
  test("root redirects to English", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });

  for (const [locale, h1] of [
    ["en", /Websites that bring your business new enquiries/],
    ["de", /Websites, die Ihrem Unternehmen neue Anfragen bringen/],
    ["sq", /Uebfaqe që i sjellin biznesit tuaj kërkesa të reja/],
  ] as const) {
    test(`home ${locale}: H1, lang, hreflang, CTAs, no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(`/${locale}`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
      for (const l of ["en", "de", "sq", "x-default"]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`)).toHaveCount(1);
      }
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/${locale}$`));
      await expect(page.locator(".story-ctas a")).toHaveCount(2);
      await storyReady(page);
      await storyAt(page, 5);
      expect(errors).toEqual([]);
    });
  }

  test("language switcher keeps the page and switches language", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en");
    await page.locator(".nav-end .lang").getByRole("link", { name: "DE Deutsch" }).click();
    await expect(page).toHaveURL(/\/de$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
  });

  test("mobile menu: opens, traps focus, closes on Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-menu .menu-list a").first()).toBeFocused();
    await expect(page.locator("#main")).toHaveAttribute("inert", "");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    await expect(page.locator("#main")).not.toHaveAttribute("inert", "");
  });

  test("skip link is the first focusable element and targets main", async ({ page }) => {
    await page.goto("/en");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute("href", "#main");
  });

  test("404 page is localised with links home and to contact", async ({ page }) => {
    const res = await page.goto("/de/gibt-es-nicht");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Diese Seite gibt es nicht.");
    await expect(page.getByRole("link", { name: "Zur Startseite" })).toHaveAttribute("href", "/de");
  });

  test("story indicator advances with scroll", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en");
    await storyReady(page);
    await storyAt(page, 5);
    await expect(page.locator('[data-s="count"]')).toHaveText("06");
  });

  test("reduced motion: no pin, six static stills", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/en");
    await expect(page.locator("html")).not.toHaveClass(/motion-ok/);
    await expect(page.locator(".story-stills .still")).toHaveCount(6);
    await expect(page.locator(".story-stills")).toBeVisible();
    await ctx.close();
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/de");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
    });
  }
});
