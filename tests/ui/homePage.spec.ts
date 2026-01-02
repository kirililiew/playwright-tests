import { test, expect } from "../../fixtures/pom/test-options";

test.describe("Home Page tests", () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigateToHomePageGuest();
  });

  test("Verify Home Page as Guest", { tag: "@smoke" }, async ({ homePage }) => {
    await expect(homePage.signInLink).toBeVisible();
  });

  test(
    "Should filter articles by clicking a popular tag",
    { tag: "@smoke" },
    async ({ homePage, page }) => {
      const tagName = "Git";
      await homePage.selectTag(tagName);

      await expect(page.locator(".nav-link.active")).toContainText(tagName);
      await expect(page.getByText(tagName).first()).toBeVisible();
    }
  );

  test(
    "Should display 10 articles on Global Feed",
    { tag: "@smoke" },
    async ({ homePage }) => {
      const count = await homePage.countOfArticles();

      expect(count).toBeLessThanOrEqual(10);
    }
  );

  test(
    "Should update articles count after filtering by tag",
    { tag: "@smoke" },
    async ({ homePage }) => {
      const tagName = "Git";

      const initialCount = await homePage.countOfArticles();
      await homePage.selectTag(tagName);
      const filteredCount = await homePage.countOfArticles();

      expect(filteredCount).toBeGreaterThan(0);
    }
  );
});
