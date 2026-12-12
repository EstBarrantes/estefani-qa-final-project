import { TOOLSHOP_BASE_URL, assertToolshopAccessible } from "./toolshopAccess.js";

export class ToolshopLoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submit = page.locator('[data-test="login-submit"]');
    this.accountTitle = page.locator('[data-test="page-title"]');
    this.accountMenu = page.locator('[data-test="nav-menu"]');
    this.loginError = page.locator('[data-test="login-error"]');
  }

  async open() {
    await this.page.goto(new URL("/auth/login", TOOLSHOP_BASE_URL).href);
    await assertToolshopAccessible(this.page);
    try {
      await this.email.waitFor({ state: "visible" });
    } catch (error) {
      await assertToolshopAccessible(this.page);
      throw error;
    }
  }

  async signIn(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
