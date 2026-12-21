import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pagePaths } from "./pages";

test.describe("accessibility", () => {
  for (const pagePath of pagePaths) {
    test(`${pagePath} has no serious violations`, async ({ page }) => {
      await page.goto(pagePath);

      const results = await new AxeBuilder({ page }).analyze();
      const seriousViolations = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );

      expect(seriousViolations).toEqual([]);
    });
  }

  test("home page works with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
