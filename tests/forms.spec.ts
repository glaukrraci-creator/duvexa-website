import { expect, test, type Page } from "@playwright/test";

// Each test gets its own client IP so the server's rate limit (8 per 10 minutes) never couples tests together.
let ipSeq = 10;
const ownIp = (page: Page) => page.setExtraHTTPHeaders({ "x-forwarded-for": `198.51.100.${ipSeq++}` });

async function fillContact(page: Page) {
  const form = page.locator("#contact form");
  await form.locator('input[name="name"]').fill("Anna Beispiel");
  await form.locator('input[name="email"]').fill("anna@example.ch");
  await form.locator('textarea[name="message"]').fill("We need a new website for our dental practice in Bern.");
  await form.locator('input[name="consent"]').check();
  return form;
}

test.describe("forms", () => {
  test("contact: empty submit shows accessible errors and focuses the first field", async ({ page }) => {
    await page.goto("/en#contact");
    const form = page.locator("#contact form");
    await form.getByRole("button", { name: "Send message" }).click();
    for (const name of ["name", "email", "message"]) {
      await expect(form.locator(`[name="${name}"]`)).toHaveAttribute("aria-invalid", "true");
    }
    await expect(form.locator('[name="consent"]')).toHaveAttribute("aria-invalid", "true");
    await expect(form.getByText("Please fill in this field.").first()).toBeVisible();
    await expect(form.getByRole("alert").first()).toHaveText("Please check the highlighted fields.");
    await expect(form.locator('[name="name"]')).toBeFocused();
    // The description points at the visible message.
    const describedBy = await form.locator('[name="email"]').getAttribute("aria-describedby");
    await expect(page.locator(`#${describedBy}`)).toHaveText(/fill in/);
  });

  test("contact: an error clears as soon as the field is fixed", async ({ page }) => {
    await page.goto("/en#contact");
    const form = page.locator("#contact form");
    await form.getByRole("button", { name: "Send message" }).click();
    await form.locator('[name="email"]').fill("not-an-email");
    await expect(form.getByText(/valid e-mail address/)).toBeVisible();
    await form.locator('[name="email"]').fill("anna@example.ch");
    await expect(form.locator('[name="email"]')).not.toHaveAttribute("aria-invalid", "true");
  });

  test("contact: without Resend keys a valid message shows the WhatsApp fallback with the text prepared", async ({ page }) => {
    await ownIp(page);
    await page.goto("/de#contact");
    const form = await fillContact(page);
    await form.locator('select[name="service"]').selectOption("design");
    await form.getByRole("button", { name: "Nachricht senden" }).click();
    const result = form.locator(".form-result");
    await expect(result).toContainText("Unser Formular ist noch nicht verbunden.");
    await expect(result).toBeFocused();
    const href = await result.getByRole("link").getAttribute("href");
    expect(href).toContain("https://wa.me/38344112011?text=");
    const text = decodeURIComponent(href!.split("text=")[1]!);
    expect(text).toContain("Name: Anna Beispiel");
    expect(text).toContain("Was brauchen Sie?: Webdesign");
    expect(text).not.toContain("consent");
    // The form keeps what was typed.
    await expect(form.locator('input[name="name"]')).toHaveValue("Anna Beispiel");
  });

  test("contact: a filled honeypot is accepted silently and never sent", async ({ page }) => {
    await ownIp(page);
    await page.goto("/en#contact");
    const form = await fillContact(page);
    await form.locator('input[name="fax_number"]').evaluate((el: HTMLInputElement) => (el.value = "spam"));
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#contact .form-result-ok")).toContainText("Thank you");
  });

  test("contact: too many messages from one visitor are rate limited", async ({ page }) => {
    await ownIp(page);
    await page.goto("/en#contact");
    const form = await fillContact(page);
    const result = form.locator(".form-result");
    for (let i = 0; i < 9; i++) {
      await form.getByRole("button", { name: "Send message" }).click();
      await expect(form.getByRole("button", { name: "Send message" })).toBeEnabled();
    }
    await expect(result).toContainText("several messages in a short time");
  });

  test("review: website address is validated, then the fallback is shown", async ({ page }) => {
    await ownIp(page);
    await page.goto("/sq/review");
    const form = page.locator(".rv-form form");
    await form.locator('[name="url"]').fill("jo një adresë");
    await form.locator('[name="name"]').fill("Arta");
    await form.locator('[name="email"]').fill("arta@example.com");
    await form.locator('[name="consent"]').check();
    await form.getByRole("button", { name: "Kërkoni analizën falas" }).click();
    await expect(form.getByText(/adresën e uebfaqes suaj/)).toBeVisible();
    await form.locator('[name="url"]').fill("https://www.example.com");
    await form.getByRole("button", { name: "Kërkoni analizën falas" }).click();
    await expect(form.locator(".form-result")).toContainText("Formulari ynë ende nuk është i lidhur.");
  });

  test("without JavaScript the server validates and shows the errors", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { "x-forwarded-for": "198.51.100.250" } });
    const page = await ctx.newPage();
    await page.goto("/en/review");
    const form = page.locator(".rv-form form");
    await form.locator('[name="name"]').fill("Max");
    await form.locator('[name="email"]').fill("max@");
    await form.getByRole("button", { name: "Request my free review" }).click();
    await page.waitForLoadState("load");
    await expect(page.locator(".rv-form").getByText(/valid e-mail address/)).toBeVisible();
    await expect(page.locator('.rv-form [name="name"]')).toHaveValue("Max");
    await ctx.close();
  });
});

test.describe("about, faq, legal", () => {
  test("both founders appear with the same title", async ({ page }) => {
    for (const [locale, role] of [["en", "Co-founder"], ["de", "Co-Founder"], ["sq", "Co-founder"]] as const) {
      await page.goto(`/${locale}`);
      await expect(page.locator("#about .ab-role")).toHaveText([role, role]);
      await expect(page.locator("#about .ab-name")).toHaveText(["Yllka Dedinca", "Glauk Rraci"]);
    }
  });

  test("FAQ structured data lists only fully answered questions", async ({ page }) => {
    await page.goto("/de");
    const json = await page.locator('#faq script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json!);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(4);
    for (const q of data.mainEntity) expect(q.acceptedAnswer.text.length).toBeGreaterThan(30);
    await expect(page.locator("#faq .svc")).toHaveCount(8);
  });

  for (const locale of ["en", "de", "sq"]) {
    for (const path of ["imprint", "privacy", "review"]) {
      test(`${path} page exists in ${locale}`, async ({ page }) => {
        const res = await page.goto(`/${locale}/${path}`);
        expect(res?.status()).toBe(200);
        await expect(page.locator("h1")).toHaveCount(1);
        if (path !== "review") await expect(page.locator(".legal-draft")).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`/${locale}/${path}$`));
      });
    }
  }
});
