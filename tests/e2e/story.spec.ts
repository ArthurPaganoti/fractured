import { expect, test } from "@playwright/test";

const chapterTitles = ["Origem", "Sinal", "Servidor", "Escudo", "Fluxo"];

test.describe("story", () => {
  test("reads every chapter without javascript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    for (const title of chapterTitles) {
      await expect(page.getByRole("heading", { level: 3, name: title })).toBeVisible();
    }
    await context.close();
  });

  test("shows every chapter and announces it while scrolling", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", /full|lite/);

    for (const [index, title] of chapterTitles.entries()) {
      const chapter = page.locator("[data-chapter]").nth(index);
      await chapter.evaluate((element) => {
        const parent = element.parentElement;
        const anchor = parent?.classList.contains("pin-spacer") ? parent : element;
        window.scrollTo(0, anchor.getBoundingClientRect().top + window.scrollY + innerHeight * 0.3);
      });
      await expect(chapter.getByText(title, { exact: true }).first()).toBeVisible();
      await expect(chapter.locator('[data-story="text"]')).toHaveCSS("opacity", "1");
      await expect(page.locator("[aria-live=polite]")).toContainText(`Capítulo ${index + 1}`);
    }
  });

  test("keeps the story still when the visitor asks for less motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.mouse.wheel(0, 400);

    await expect(page.locator(".pin-spacer")).toHaveCount(0);
  });
});
