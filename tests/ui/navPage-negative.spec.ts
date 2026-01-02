import { test, expect } from "../../fixtures/pom/test-options";
import { negativeLoginCases } from "../../test-data/negative-test-data";

test.describe("Login - Negative scenarios", () => {
  test.beforeEach(async ({ page, navPage }) => {
    await page.goto(process.env.URL!);
    await navPage.openSignIn();
  });

  for (const testCase of negativeLoginCases) {
    test(`Should show error when ${testCase.title}`, async ({ navPage }) => {
      await navPage.fillLoginForm(testCase.email, testCase.password);
      await navPage.submitLogin();

      await navPage.waitForErrorMessage();

      const errors = await navPage.getErrorMessagesText();
      expect(errors).toContain(testCase.expectedError);
    });
  }
});
