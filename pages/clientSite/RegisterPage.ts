import { Page, Locator, expect } from "@playwright/test";
/**
 * This is the page object for the RegisterPage Page.
 * @export
 * @class RegisterPage
 * @typedef {RegisterPage}
 */
export class RegisterPage {
  constructor(private page: Page) {}

  get inputFieldUsername(): Locator {
    return this.page.getByRole("textbox", { name: "Username" });
  }
  get inputFieldEmail(): Locator {
    return this.page.getByRole("textbox", { name: "Email" });
  }
  get inputFieldPassword(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }
  get buttonSignUp(): Locator {
    return this.page.getByRole("button", { name: "Sign up" });
  }
  get headerSignUp(): Locator {
    return this.page.getByRole("heading", { name: "Sign up" });
  }
  get errorMessage(): Locator {
    return this.page.locator(".error-messages");
  }

  profileName(username: string): Locator {
    return this.page.getByRole("link", { name: username, exact: true });
  }

  async registrationOfUser(username: string, email: string, password: string) {
    await this.inputFieldUsername.fill(username);
    await this.inputFieldEmail.fill(email);
    await this.inputFieldPassword.fill(password);

    await this.buttonSignUp.click();
  }
}
