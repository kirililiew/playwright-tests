import { Page, Locator, expect } from "@playwright/test";
/**
 * This is the page object for the NavPage Page.
 * @export
 * @class NavPage
 * @typedef {NavPage}
 */
export class NavPage {
  constructor(private page: Page) {}
  get header(): Locator {
    return this.page
      .locator("app-layout-header")
      .getByRole("link", { name: "conduit" });
  }
  get homeLink(): Locator {
    return this.page.getByRole("link", { name: "Home", exact: true });
  }
  get signInLink(): Locator {
    return this.page.getByRole("link", { name: "Sign in" });
  }
  get signUpLink(): Locator {
    return this.page.getByRole("link", { name: "Sign up" });
  }
  get emailInputField(): Locator {
    return this.page.getByRole("textbox", { name: "Email" });
  }
  get passwordInputField(): Locator {
    return this.page.getByRole("textbox", { name: "Password" });
  }
  get signInButton(): Locator {
    return this.page.getByRole("button", { name: "Sign in" });
  }
  get profileUserName(): Locator {
    return this.page.getByRole("link", { name: process.env.USER_NAME });
  }
  get errorMessage(): Locator {
    return this.page.locator("app-list-errors .error-messages li");
  }

  async logIn(email: string, password: string) {
    await this.signInLink.click();
    await this.emailInputField.fill(email);
    await this.passwordInputField.fill(password);
    await this.signInButton.click();
  }
  async openSignIn() {
    await this.signInLink.click();
  }
  async fillEmail(email: string) {
    await this.emailInputField.fill(email);
  }
  async fillPassword(password: string) {
    await this.passwordInputField.fill(password);
  }
  async fillLoginForm(email: string, password: string) {
    await this.emailInputField.fill(email);
    await this.passwordInputField.fill(password);
  }
  async submitLogin() {
    await this.signInButton.click();
  }
  async getErrorMessagesText() {
    return await this.errorMessage.allTextContents();
  }
  async isSignInButtonDisabled(): Promise<boolean> {
    return await this.signInButton.isDisabled();
  }
  async waitForErrorMessage(): Promise<void> {
    await this.page.locator("app-list-errors").waitFor({ state: "visible" });
  }
}
