import { test, expect } from "../../fixtures/pom/test-options";
import { User } from "../../fixtures/api/types-guards";
import { UserSchema } from "../../fixtures/api/schemas";
import { negativeLoginCases } from "../../test-data/negative-test-data";
import { ErrorResponseSchema } from "../../fixtures/api/schemas";

test.describe("Login API", () => {
  test(
    "User is able to login with valid credentials",
    { tag: "@API" },
    async ({ apiRequest }) => {
      const { status, body } = await apiRequest<User>({
        method: "POST",
        url: "/api/users/login",
        baseUrl: process.env.API_URL,
        body: {
          user: {
            email: process.env.EMAIL!,
            password: process.env.PASSWORD!,
          },
        },
      });
      expect(status).toBe(200);
      expect(UserSchema.parse(body)).toBeTruthy();
    }
  );
});

test.describe("Login API - Negative scenarios", () => {
  for (const testCase of negativeLoginCases) {
    test(
      `Should fail when ${testCase.title}`,
      { tag: "@API" },
      async ({ apiRequest }) => {
        const { status, body } = await apiRequest({
          method: "POST",
          url: "api/users/login",
          baseUrl: process.env.API_URL,
          body: {
            user: {
              email: testCase.email,
              password: testCase.password,
            },
          },
        });
        const expectedStatus = testCase.title.includes("invalid") ? 403 : 422;
        expect(status).toBe(expectedStatus);

        const parsed = ErrorResponseSchema.parse(body);

        const backendMessages = Object.values(parsed.errors).flat();

        expect(backendMessages).toContain(testCase.expectedErrorAPI);
      }
    );
  }
});
