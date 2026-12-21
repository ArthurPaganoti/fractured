import { expect, test } from "@playwright/test";

test.describe("motion levels", () => {
  test("uses the reduced level when the system asks for less motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    await expect(page.getByRole("button", { name: "Menos movimento" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  test("keeps the visitor choice after reloading", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menos movimento" });

    await expect(toggle).toBeEnabled();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
    await expect(page.getByRole("button", { name: "Menos movimento" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  test("reveals every panel once it is scrolled into view", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", /full|lite/);

    for (const panel of await page.locator("[data-animate]").all()) {
      await panel.scrollIntoViewIfNeeded();
      await expect(panel).toHaveCSS("opacity", "1");
    }
  });
});
