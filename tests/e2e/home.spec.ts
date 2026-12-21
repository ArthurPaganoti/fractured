import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("shows the profile as the main heading", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Arthur Paganoti · Fractured");
    await expect(page.getByRole("heading", { level: 1, name: "Arthur Paganoti" })).toBeVisible();
  });

  test("renders every section in order", async ({ page }) => {
    await page.goto("/");

    const headings = await page.getByRole("heading", { level: 2 }).allTextContents();
    expect(headings).toEqual([
      "História",
      "Experiência",
      "Projetos",
      "Stacks",
      "Formação",
      "Contato",
    ]);
  });

  test("navigates to each section from the menu", async ({ page }) => {
    await page.goto("/");
    const navigation = page.getByRole("navigation", { name: "Principal" });

    for (const [label, id] of [
      ["História", "story"],
      ["Experiência", "experience"],
      ["Projetos", "projects"],
      ["Stacks", "stack"],
      ["Contato", "contact"],
    ] as const) {
      await navigation.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });
});
