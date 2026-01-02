import { Page, Locator, expect } from "@playwright/test";
/**
 * This is the page object for the HomePage Page.
 * @export
 * @class HomePage
 * @typedef {HomePage}
 */
export class HomePage {
  constructor(private page: Page) {}
  get signInLink(): Locator {
    return this.page.getByRole("link", { name: "Sign in" });
  }
  get popularTags(): Locator {
    return this.page.locator(".sidebar");
  }
  get articlePreview(): Locator {
    return this.page.locator(".article-preview");
  }

  async navigateToHomePageGuest() {
    await this.page.goto(process.env.URL!);
  }
  async selectTag(tagName: string) {
    const tag = this.page
      .locator(".sidebar .tag-list")
      .getByText(tagName, { exact: true });

    const responsePromise = this.page.waitForResponse(
      new RegExp(`/api/articles.*tag=${tagName}`, "i"),
      { timeout: 10000 }
    );
    await tag.click();
    return await responsePromise;
  }
  async countOfArticles(): Promise<number> {
    await this.articlePreview
      .first()
      .waitFor({ state: `visible`, timeout: 10000 });
    return await this.articlePreview.count();
  }
}
