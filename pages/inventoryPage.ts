import { expect, Page } from '@playwright/test';
import { BasePage } from './basePage.js';

export class InventoryPage extends BasePage {
  readonly pageTitle = this.page.locator('.title');
  readonly cartBadge = this.page.locator('.shopping_cart_badge');
  readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');
  readonly inventoryItems = this.page.locator('.inventory_item');
  readonly menuButton = this.page.locator('#react-burger-menu-btn');
  readonly logoutLink = this.page.locator('#logout_sidebar_link');

  constructor(page: Page) {
    super(page);
  }

  async addProduct(productName: string) {
    const productButton = this.page.locator('.inventory_item').filter({ hasText: productName }).locator('button');
    await productButton.click();
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
  }

  async expectTitle(title: string) {
    await expect(this.pageTitle, 'Inventory page title should be displayed').toHaveText(title);
  }

  async expectCartCount(count: number) {
    if (count === 0) {
      await expect(this.cartBadge, 'Cart badge should not be visible when the cart is empty').toHaveCount(0);
      return;
    }

    await expect(this.cartBadge, `Cart badge should show ${count}`).toBeVisible();
    await expect(this.cartBadge, `Cart badge should show ${count}`).toHaveText(String(count));
  }

  async expectProductsSortedAscending() {
    const prices = await this.inventoryItems.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map((price) => Number(price.replace('$', '')));
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices, 'Products should be sorted by ascending price').toEqual(sorted);
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
