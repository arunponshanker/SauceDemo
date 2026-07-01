import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class CheckoutPage extends BasePage {
  readonly firstNameInput = this.page.locator('[data-test="firstName"]');
  readonly lastNameInput = this.page.locator('[data-test="lastName"]');
  readonly zipCodeInput = this.page.locator('[data-test="postalCode"]');
  readonly continueButton = this.page.locator('[data-test="continue"]');
  readonly finishButton = this.page.locator('[data-test="finish"]');
  readonly confirmationMessage = this.page.locator('.complete-header');
  readonly errorMessage = this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    super(page);
  }

  async enterPersonalInfo(firstName: string, lastName: string, zipCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zipCode);
    await this.continueButton.click();
  }

  async continueWithEmptyFirstName(lastName: string, zipCode: string) {
    await this.firstNameInput.fill('');
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zipCode);
    await this.continueButton.click();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async expectSuccessMessage(message: string) {
    await expect(this.confirmationMessage, 'Checkout success message should be visible').toContainText(message);
  }

  async expectValidationMessage(message: string) {
    await expect(this.errorMessage, 'Checkout validation message should be visible').toContainText(message);
  }
}
