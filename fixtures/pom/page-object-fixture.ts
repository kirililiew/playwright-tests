import { test as base } from "@playwright/test";
import { HomePage } from "../../pages/clientSite/HomePage";
import { NavPage } from "../../pages/clientSite/NavPage";
import { ArticlePage } from "../../pages/clientSite/ArticlePage";
import { RegisterPage } from "../../pages/clientSite/RegisterPage";

export type FrameworkFixtures = {
  homePage: HomePage;

  navPage: NavPage;

  articlePage: ArticlePage;

  registerPage: RegisterPage;
};

export const test = base.extend<FrameworkFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  navPage: async ({ page }, use) => {
    await use(new NavPage(page));
  },

  articlePage: async ({ page }, use) => {
    await use(new ArticlePage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
});

export { expect } from "@playwright/test";
