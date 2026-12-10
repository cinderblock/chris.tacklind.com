import { test, expect } from "@playwright/test";
import { INVENTIONS } from "../app/content/inventions";
import { SITE } from "../app/site";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has the title, heading and description", async ({ page }) => {
    await expect(page).toHaveTitle("Chris Tacklind");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Chris Tacklind",
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      SITE.description,
    );
  });

  test("has a canonical link and social cards", async ({ page }) => {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://chris.tacklind.com/",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://chris.tacklind.com/og.png",
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
  });

  test("stays out of search results while a draft", async ({ page }) => {
    const robots = page.locator('meta[name="robots"]');
    if (SITE.draft) await expect(robots).toHaveAttribute("content", "noindex");
    else await expect(robots).toHaveCount(0);
  });

  test("serves its icons and social card", async ({ page, request }) => {
    const hrefs = await page
      .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((links) => links.map((l) => l.getAttribute("href")!));
    expect(hrefs).toHaveLength(3);
    for (const href of [...hrefs, "/og.png"]) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
      expect(response.headers()["content-type"], href).toMatch(/^image\//);
    }
  });

  test("shows every patent, each with its drawing", async ({
    page,
    request,
  }) => {
    const sheets = page.locator("button.sheet");
    await expect(sheets).toHaveCount(INVENTIONS.length);
    for (const { image } of INVENTIONS) {
      const response = await request.get(image);
      expect(response.status(), image).toBe(200);
    }
  });

  test("opens a patent's abstract, steps through, and closes", async ({
    page,
  }) => {
    const first = [...INVENTIONS].sort((a, b) => a.year - b.year)[0];
    const dialog = page.getByRole("dialog");
    // A click before React hydrates the page does nothing, so retry it.
    await expect(async () => {
      await page.locator("button.sheet").first().click();
      await expect(dialog).toBeVisible({ timeout: 1_000 });
    }).toPass();
    await expect(dialog.getByRole("heading")).toHaveText(first.title);
    await expect(
      dialog.getByRole("link", { name: /Google Patents/ }),
    ).toHaveAttribute("href", first.url);

    await dialog.getByRole("button", { name: /Next/ }).click();
    await expect(dialog.getByRole("heading")).not.toHaveText(first.title);
    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByRole("heading")).toHaveText(first.title);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("links the email address", async ({ page }) => {
    await expect(page.getByRole("link", { name: SITE.email })).toHaveAttribute(
      "href",
      `mailto:${SITE.email}`,
    );
  });

  test("uses no native title tooltips", async ({ page }) => {
    await expect(page.locator("body [title]")).toHaveCount(0);
  });
});

test.describe("404 page", () => {
  test("says not found and links home", async ({ page }) => {
    await page.goto("/nonexistent-page");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("404");
    const link = page.getByRole("link", { name: "Go back home" });
    await expect(link).toHaveAttribute("href", "/");
  });
});
