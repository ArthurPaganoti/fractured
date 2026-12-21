import path from "node:path";
import { expect, type Page, test } from "@playwright/test";

const visualScreens = new Set(["small-phone", "tablet", "full-hd"]);
const chapterIds = ["origin", "signal", "server", "shield", "stream"];
const scenarios = [
  { name: "full-light", quality: "full", colorScheme: "light" },
  { name: "lite-light", quality: "lite", colorScheme: "light" },
  { name: "reduced-light", quality: "reduced", colorScheme: "light" },
  { name: "full-dark", quality: "full", colorScheme: "dark" },
] as const;

async function scrollToChapter(page: Page, chapterId: string) {
  await page.evaluate((id) => {
    const element = document.querySelector(`[data-chapter="${id}"]`);
    const anchor = element?.parentElement?.classList.contains("pin-spacer")
      ? element.parentElement
      : element;
    const isPinned = anchor !== element;
    const top = (anchor?.getBoundingClientRect().top ?? 0) + window.scrollY;
    window.scrollTo(0, top + (isPinned ? window.innerHeight * 0.75 : 0));
  }, chapterId);
}

test.describe("visual regression", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(!visualScreens.has(testInfo.project.name), "visual snapshots use three screens");
  });

  for (const scenario of scenarios) {
    test(`story chapters at ${scenario.name}`, async ({ page }) => {
      await page.emulateMedia({
        colorScheme: scenario.colorScheme,
        reducedMotion: "no-preference",
      });
      await page.addInitScript((quality) => {
        window.localStorage.setItem("fractured-motion", quality);
      }, scenario.quality);
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-motion", scenario.quality);
      await page.mouse.wheel(0, 10);
      if (scenario.quality === "full") {
        await expect(page.locator(".pin-spacer")).toHaveCount(chapterIds.length);
      }

      for (const chapterId of chapterIds) {
        await scrollToChapter(page, chapterId);
        const chapter = page.locator(`[data-chapter="${chapterId}"]`);
        await expect(chapter.locator('[data-story="caption"]').last()).toHaveCSS("opacity", "1");
        await expect(page).toHaveScreenshot(`${scenario.name}-${chapterId}.png`, {
          animations: "disabled",
          caret: "hide",
          stylePath: path.join(__dirname, "visual.css"),
          maxDiffPixelRatio: 0.01,
        });
      }
    });
  }
});
