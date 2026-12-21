import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("shows the main heading", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Fractured");
    await expect(page.getByRole("heading", { level: 1, name: "Fractured" })).toBeVisible();
  });
});
