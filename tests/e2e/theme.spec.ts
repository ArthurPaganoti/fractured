import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const darkPaper = "rgb(22, 21, 19)";
const lightPaper = "rgb(242, 242, 240)";

function backgroundColor(page: import("@playwright/test").Page) {
  return page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
}

test.describe("theme", () => {
  test("follows the system theme even without javascript", async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: "dark", javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    expect(await backgroundColor(page)).toBe(darkPaper);
    await context.close();
  });

  test("switches theme from the sun and moon button and keeps the choice", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Tema escuro" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(await backgroundColor(page)).toBe(darkPaper);

    await page.reload();
    await expect(page.getByRole("button", { name: "Tema escuro" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await backgroundColor(page)).toBe(darkPaper);

    await page.getByRole("button", { name: "Tema escuro" }).click();
    expect(await backgroundColor(page)).toBe(lightPaper);
  });

  test("has no serious violations in the dark theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");

    const results = await new AxeBuilder({ page }).analyze();
    const seriousViolations = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical",
    );
    expect(seriousViolations).toEqual([]);
  });
});
