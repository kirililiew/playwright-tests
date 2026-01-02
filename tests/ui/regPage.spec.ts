import { test, expect } from "../../fixtures/pom/test-options";
import { faker } from "@faker-js/faker";
import { negativeRegistrationCases } from "../../test-data/negative-test-data";

test.describe("Registration Page tests", () => {
  test.beforeEach(async ({ homePage, navPage }) => {
    await homePage.navigateToHomePageGuest();
    await navPage.signUpLink.click();
  });

  test(
    "Verify the user is able to register",
    { tag: "@sanity" },
    async ({ registerPage, navPage }) => {
      const randomUsername = faker.internet.username();
      const randomEmail = faker.internet.email();
      const randomPassword = faker.internet.password({ length: 8 });

      await registerPage.registrationOfUser(
        randomUsername,
        randomEmail,
        randomPassword
      );

      await expect(registerPage.profileName(randomUsername)).toHaveText(
        randomUsername
      );
    }
  );

  for (const testData of negativeRegistrationCases) {
    test(`Verify registration fails when ${testData.title}`, async ({
      registerPage,
    }) => {
      await registerPage.registrationOfUser(
        testData.username,
        testData.email,
        testData.password
      );
      await expect(registerPage.errorMessage).toContainText(testData.error);
    });
  }
});
