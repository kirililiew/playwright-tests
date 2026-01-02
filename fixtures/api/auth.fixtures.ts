import { test as base, expect } from "../pom/test-options";
import { UserSchema } from "./schemas";
import { User } from "./types-guards";

type AuthFixtures = {
  authToken: string;
};

export const test = base.extend<AuthFixtures>({
  authToken: async ({ apiRequest }, use) => {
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
    const parsed = UserSchema.parse(body);
    await use(parsed.user.token);
  },
});
