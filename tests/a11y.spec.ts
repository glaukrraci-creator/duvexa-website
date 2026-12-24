import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/en", "/de", "/sq", "/en/missing-page", "/en/work/octadent", "/de/work/garage-talgrund", "/sq/work/flussberg-haustechnik", "/de/work/zahnpraxis-weidblick", "/sq/work/volthalde", "/de/work/hr-portal", "/en/review", "/de/imprint", "/sq/privacy"];

for (const path of PAGES) {
  for (const reduced of [false, true]) {
    test(`axe: ${path}${reduced ? " (reduced motion)" : ""} has no serious or critical violations`, async ({ browser }) => {
      const ctx = await browser.newContext(reduced ? { reducedMotion: "reduce" } : {});
      const page = await ctx.newPage();
      await page.goto(path);
      await page.waitForTimeout(800);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const bad = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      await ctx.close();
    });
  }
}
