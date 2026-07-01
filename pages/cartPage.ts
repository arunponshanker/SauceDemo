import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class CartPage extends BasePage {
  readonly checkoutButton = this.page.locator('[data-test="checkout"]');
  readonly cartItems = this.page.locator('.cart_item');
  readonly removeButtons = this.page.locator('[data-test^="remove-"]');

  constructor(page: Page) {
    super(page);
  }

  async expectProductVisible(productName: string) {
    await expect(this.cartItems.filter({ hasText: productName }), `Product ${productName} should appear in the cart`).toBeVisible();
  }

  async removeProduct(productName: string) {
    const item = this.cartItems.filter({ hasText: productName });
    await item.locator('button').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
