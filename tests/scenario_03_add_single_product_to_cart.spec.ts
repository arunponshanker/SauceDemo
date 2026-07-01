import { test } from './fixtures.js';
import { config } from '../utils/config.js';

test('Scenario 3 - Adding one product updates the cart badge and cart page', async ({ loginPage, inventoryPage, cartPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.addProduct(config.products.backpack);
  await inventoryPage.expectCartCount(1);
  await inventoryPage.openCart();
  await cartPage.expectProductVisible(config.products.backpack);
});
