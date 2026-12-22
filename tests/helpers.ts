import type { Page } from "@playwright/test";

/** Wait until the scroll-story timeline is built (data-ready on the story section). */
export async function storyReady(page: Page) {
  // Motion code loads on the first sign of intent (or after idle): signal intent, as a visitor would.
  await page.waitForLoadState("load");
  await page.evaluate(() => window.dispatchEvent(new Event("pointerdown")));
  await page.waitForSelector('[data-story][data-ready="true"]', { state: "attached", timeout: 15_000 });
  await page.evaluate(() => document.fonts.ready);
}

/** Scroll so the story timeline sits at time `t` (0…5.4), then let the scrub settle. */
export async function storyAt(page: Page, t: number) {
  await page.evaluate((time) => {
    const el = document.querySelector<HTMLElement>("[data-story]")!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const length = el.offsetHeight - window.innerHeight;
    window.scrollTo(0, top + (length * time) / 5.4);
  }, t);
  await page.waitForTimeout(1400);
}
