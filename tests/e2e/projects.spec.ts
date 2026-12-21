import { expect, test } from "@playwright/test";
import { projectSlugs } from "./pages";

test.describe("project pages", () => {
  for (const slug of projectSlugs) {
    test(`opens ${slug} from the home page`, async ({ page }) => {
      await page.goto("/");
      await page
        .getByRole("link", { name: /Ver projeto/ })
        .and(page.locator(`[href="/projects/${slug}"]`))
        .click();

      await expect(page).toHaveURL(`/projects/${slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const repositories = page.getByRole("list", { name: "Links do projeto" }).getByRole("link");
      await expect(repositories.first()).toHaveAttribute(
        "href",
        /^https:\/\/github\.com\/ArthurPaganoti\//,
      );
    });
  }

  test("labels the rpg-hxh repositories as backend and frontend", async ({ page }) => {
    await page.goto("/projects/rpg-hxh");
    const repositories = page.getByRole("list", { name: "Links do projeto" });

    await expect(repositories.getByRole("link", { name: "Backend" })).toHaveAttribute(
      "href",
      "https://github.com/ArthurPaganoti/rpg-hxh",
    );
    await expect(repositories.getByRole("link", { name: "Frontend" })).toHaveAttribute(
      "href",
      "https://github.com/ArthurPaganoti/rpg-hxh-web",
    );
  });

  test("shows the not found page without indexing an unknown project", async ({ page }) => {
    await page.goto("/projects/missing-project");

    await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
});
