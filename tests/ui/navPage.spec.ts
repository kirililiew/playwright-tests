import { test, expect } from "../../fixtures/pom/test-options";

test.describe("Navigation page - tests", () => {
  test(
    "Login with valid data",
    { tag: "@smoke" },
    async ({ homePage, navPage }) => {
      await test.step("Navigate to Home Page", async () => {
        await homePage.navigateToHomePageGuest();
      });
      await test.step("Verify Authentication", async () => {
        await navPage.logIn(process.env.EMAIL!, process.env.PASSWORD!);

        await expect(navPage.signInLink).not.toBeVisible();
      });
    }
  );

  test(
    "Sign in button is disabled until both fields are filled",
    { tag: "@smoke" },
    async ({ homePage, navPage }) => {
      await homePage.navigateToHomePageGuest();
      await navPage.openSignIn();

      await expect(navPage.signInButton).toBeDisabled();

      await navPage.fillEmail(process.env.EMAIL!);
      await navPage.fillPassword(process.env.PASSWORD!);

      await expect(navPage.signInButton).toBeEnabled();
    }
  );
});
