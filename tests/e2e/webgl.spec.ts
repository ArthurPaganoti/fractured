import { expect, test } from "@playwright/test";

test.describe("webgl scene", () => {
  test("waits for the first interaction before drawing the paper", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", /full|lite/);
    await expect(page.locator("canvas")).toHaveCount(0);

    const quality = await page.locator("html").getAttribute("data-motion");
    test.skip(quality !== "full", "the device runs the lite level");

    await page.mouse.wheel(0, 400);
    await expect(page.locator("canvas")).toHaveCount(1);
  });

  test("keeps the page free of webgl when the visitor asks for less motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");

    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(1000);
    await expect(page.locator("canvas")).toHaveCount(0);
  });

  test("leaves the content clickable over the canvas", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.mouse.wheel(0, 400);
    const toggle = page.getByRole("button", { name: "Menos movimento" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("canvas")).toHaveCount(0);
  });
});
