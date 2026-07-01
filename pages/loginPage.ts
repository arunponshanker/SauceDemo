import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class LoginPage extends BasePage {
  readonly usernameInput = this.page.locator('[data-test="username"]');
  readonly passwordInput = this.page.locator('[data-test="password"]');
  readonly loginButton = this.page.locator('[data-test="login-button"]');
  readonly errorMessage = this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await super.open('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectErrorVisible(message?: string) {
    await expect(this.errorMessage, 'Error message should be visible for invalid login').toBeVisible();
    if (message) {
      await expect(this.errorMessage, 'Error message should match the expected text').toContainText(message);
    }
  }
}
