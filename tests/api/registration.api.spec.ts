import { faker } from "@faker-js/faker";
import { test, expect } from "../../fixtures/pom/test-options";
import { User } from "../../fixtures/api/types-guards";
import { UserSchema } from "../../fixtures/api/schemas";
import { ErrorResponseSchema } from "../../fixtures/api/schemas";
import { negativeRegistrationCases } from "../../test-data/negative-test-data";

test.describe("User API - Registration, Get, Update", () => {
  test(
    "Register of new user successfully",
    { tag: "@API" },
    async ({ apiRequest }) => {
      const randomUsername = faker.internet.username();
      const randomEmail = faker.internet.email();
      const randomPassword = faker.internet.password({ length: 8 });

      const { status, body } = await apiRequest<User>({
        method: "POST",
        url: "/api/users",
        baseUrl: process.env.API_URL,
        body: {
          user: {
            username: randomUsername,
            email: randomEmail,
            password: randomPassword,
          },
        },
      });
      expect(status).toBe(201);

      expect(UserSchema.parse(body)).toBeTruthy();
      expect(body.user.email).toBe(randomEmail);
      expect(body.user.token).toBeTruthy();
    }
  );

  test(
    "Get current user profile successfully",
    { tag: "@API" },
    async ({ apiRequest }) => {
      const { status, body } = await apiRequest<User>({
        method: "GET",
        url: "api/user",
        baseUrl: process.env.API_URL,
        headers: process.env.ACCESS_TOKEN,
      });
      expect(status).toBe(200);
      const parsed = UserSchema.parse(body);
      expect(parsed.user.username).toBe(process.env.USER_NAME);
      expect(parsed.user.email).toBe(process.env.EMAIL);
    }
  );
});

test.describe("Registration API - Negative scenarios", () => {
  for (const testCase of negativeRegistrationCases) {
    test(`Should fail registration when ${testCase.title}`, async ({
      apiRequest,
    }) => {
      const { status, body } = await apiRequest({
        method: "POST",
        url: "api/users",
        baseUrl: process.env.API_URL,
        body: {
          user: {
            username: testCase.username,
            email: testCase.email,
            password: testCase.password,
          },
        },
      });

      expect(status).toBe(422);

      const parsed = ErrorResponseSchema.parse(body);

      const backendMessages = Object.values(parsed.errors).flat();

      expect(backendMessages).toContain(testCase.expectedErrorAPI);
      expect(Object.values(parsed.errors).flat()).toContain(
        testCase.expectedErrorAPI
      );
    });
  }
});
