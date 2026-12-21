import { expect, test } from "@playwright/test";
import { pagePaths } from "./pages";

const minimumTouchTargetSize = 44;

for (const pagePath of pagePaths) {
  test.describe(`responsive layout of ${pagePath}`, () => {
    test("has no horizontal scroll", async ({ page }) => {
      await page.goto(pagePath);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );

      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("keeps every text element inside the viewport", async ({ page }) => {
      await page.goto(pagePath);

      const viewportWidth = page.viewportSize()?.width ?? 0;
      const overflowingElements = await page.evaluate((width) => {
        const textElements = [...document.querySelectorAll("h1, h2, h3, h4, p, a, button, li")];
        return textElements
          .filter((element) => {
            const bounds = element.getBoundingClientRect();
            return bounds.left < 0 || bounds.right > width;
          })
          .map((element) => element.outerHTML);
      }, viewportWidth);

      expect(overflowingElements).toEqual([]);
    });

    test("keeps every text element inside its own box", async ({ page }) => {
      await page.goto(pagePath);

      const overflowingElements = await page.evaluate(() => {
        const textElements = [...document.querySelectorAll("h1, h2, h3, h4, p, a, button")];
        return textElements
          .filter((element) => element.scrollWidth > element.clientWidth)
          .map((element) => element.outerHTML);
      });

      expect(overflowingElements).toEqual([]);
    });

    test("gives touch targets the minimum size", async ({ page }, testInfo) => {
      test.skip(!testInfo.project.use.hasTouch, "Only touch devices");
      await page.goto(pagePath);

      const smallTargets = await page.evaluate((minimumSize) => {
        const targets = [...document.querySelectorAll("a, button, [role='button'], input, select")];
        return targets
          .filter((target) => {
            const bounds = target.getBoundingClientRect();
            return bounds.width < minimumSize || bounds.height < minimumSize;
          })
          .map((target) => target.outerHTML);
      }, minimumTouchTargetSize);

      expect(smallTargets).toEqual([]);
    });
  });
}
