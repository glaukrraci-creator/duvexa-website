import { expect, test } from "@playwright/test";
import { storyReady } from "./helpers";

test.describe("work, services, process", () => {
  test("work list shows every project with its honesty label", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("#work .wk")).toHaveCount(6);
    await expect(page.locator("#work .tag", { hasText: "Live demo" })).toHaveCount(1);
    await expect(page.locator("#work .tag", { hasText: "Concept project" })).toHaveCount(4);
  });

  test("project card opens its detail page", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/en");
    await page.getByRole("link", { name: "OctaDent" }).click();
    await expect(page).toHaveURL(/\/en\/work\/octadent$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("OctaDent");
    await expect(page.getByText("It was not commissioned")).toBeVisible();
    const live = page.getByRole("link", { name: /Open the live demo/ });
    await expect(live).toHaveAttribute("href", "https://octadent-demo.vercel.app/en");
    await expect(live).toHaveAttribute("target", "_blank");
    // Canonical is checked on a fresh load (what search engines read). After a very early client-side
    // click, Next.js can briefly keep the previous page's canonical in <head>; see docs/DECISIONS.md.
    await page.goto("/en/work/octadent");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/work\/octadent$/);
  });

  for (const [locale, label, note] of [
    ["en", "Concept project", "This is a concept project"],
    ["de", "Konzeptprojekt", "Dies ist ein Konzeptprojekt"],
    ["sq", "Projekt koncept", "Ky është një projekt koncept"],
  ] as const) {
    test(`concept page is labelled as a concept (${locale})`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(m.text()));
      await page.goto(`/${locale}/work/garage-talgrund`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator(".pd-hero .tag")).toHaveText(label);
      await expect(page.getByText(note)).toBeVisible();
      await expect(page.getByRole("link", { name: /octadent-demo/ })).toHaveCount(0);
      expect(errors).toEqual([]);
    });
  }

  // The shop prototype was prepared for a real business that has not approved being shown:
  // nothing of theirs may appear anywhere on our site, in any language.
  for (const path of ["/en", "/de", "/sq", "/en/work/volthalde", "/de/work/volthalde", "/sq/work/volthalde"]) {
    test(`no trace of the unapproved business on ${path}`, async ({ page }) => {
      await page.goto(path);
      const html = (await page.content()).toLowerCase();
      for (const word of ["rrota", "fushë kosov", "abi çarshi", "38345"]) expect(html, word).not.toContain(word);
    });
  }

  test("built concept says Features, and is still labelled a concept", async ({ page }) => {
    await page.goto("/en/work/volthalde");
    await expect(page.locator(".pd-hero .tag")).toHaveText(/Concept project/);
    await expect(page.locator("#pd-features")).toHaveText("Features");
    await expect(page.getByText("We built it as a working prototype")).toBeVisible();
  });

  test("own product is labelled as our product, with demo-data note and no live link", async ({ page }) => {
    await page.goto("/de/work/hr-portal");
    await expect(page.locator(".pd-hero .tag")).toHaveText("Eigenes Produkt");
    await expect(page.getByText("Es ist kein Kundenprojekt")).toBeVisible();
    await expect(page.locator(".pd-phone img")).toHaveCount(1);
    await expect(page.locator(".pd-prices")).toContainText(/CHF\s?3['’]900/);
    await expect(page.locator(".pd-prices")).toContainText(/CHF\s?69/);
    await expect(page.locator(".pd-prices")).toContainText("auf Anfrage");
    await expect(page.locator(".pd-hero a[target=_blank]")).toHaveCount(0);
  });

  test("unknown project is a 404", async ({ page }) => {
    const res = await page.goto("/en/work/not-a-project");
    expect(res?.status()).toBe(404);
  });

  test("service rows expand and collapse with mouse and keyboard", async ({ page }) => {
    await page.goto("/en");
    const head = page.locator("#services .svc-head").first();
    const panel = page.locator("#svc-design-panel");
    await expect(head).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toHaveAttribute("inert", "");
    await head.click();
    await expect(head).toHaveAttribute("aria-expanded", "true");
    await expect(panel).not.toHaveAttribute("inert", "");
    await expect(panel.getByText("Page designs for phone and desktop")).toBeVisible();
    await head.focus();
    await page.keyboard.press("Enter");
    await expect(head).toHaveAttribute("aria-expanded", "false");
  });

  test("without JavaScript every service description is readable", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/en");
    await expect(page.getByText("A design made for your business and your customers.")).toBeVisible();
    await expect(page.getByText("Help local customers find you")).toBeVisible();
    await ctx.close();
  });

  test("packages show starting prices in CHF and EUR, and the care plan", async ({ page }) => {
    await page.goto("/de");
    await expect(page.locator('#packages [data-todo^="price-"]')).toHaveCount(0);
    await expect(page.locator("#packages .pk").first()).toContainText(/CHF\s?1['’]790/);
    await expect(page.locator("#packages .pk").first()).toContainText(/EUR\s?1['’]890/);
    await expect(page.locator("#packages .pk-care")).toContainText("Betreuungsplan");
    await expect(page.locator("#packages .pk")).toHaveCount(3);
    await expect(page.locator("#packages").getByText("Auf Anfrage")).toBeVisible();
  });

  test("process lists six steps with what happens, what you receive, what we need", async ({ page }) => {
    await page.goto("/sq");
    await expect(page.locator("#process .pstep")).toHaveCount(6);
    await expect(page.locator("#process .pstep dt")).toHaveCount(18);
  });

  test("process indicator stays in step after service rows change the page height", async ({ page }) => {
    await page.goto("/en");
    await storyReady(page);
    for (const head of await page.locator("#services .svc-head").all()) await head.click();
    await page.waitForTimeout(800); // rows finish opening, then the debounced ScrollTrigger refresh runs
    const step = page.locator("#process .pstep").nth(3);
    await step.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4));
    await expect(step).toHaveAttribute("data-active");
    await expect(page.locator("#process .pstep").nth(4)).not.toHaveAttribute("data-active");
    await expect(page.locator('#process [data-p="count"]')).toHaveText(/04/);
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`no horizontal overflow on a project page at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/de/work/flussberg-haustechnik");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
    });
  }
});
