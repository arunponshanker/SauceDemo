import { test, expect } from './fixtures.js';
import { config } from '../utils/config.js';

test('Scenario 4 - Adding three products and removing one leaves the correct number in cart', async ({ loginPage, inventoryPage, cartPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.addProduct(config.products.backpack);
  await inventoryPage.addProduct(config.products.bikeLight);
  await inventoryPage.addProduct(config.products.boltTShirt);
  await inventoryPage.expectCartCount(3);
  await inventoryPage.openCart();
  await cartPage.removeProduct(config.products.bikeLight);
  await expect(cartPage.cartItems).toHaveCount(2);
});
