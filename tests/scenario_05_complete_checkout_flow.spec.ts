import { test } from './fixtures.js';
import { config } from '../utils/config.js';
import { testData } from '../utils/testData.js';

test('Scenario 5 - Completing checkout shows the order confirmation message', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.addProduct(config.products.backpack);
  await inventoryPage.addProduct(config.products.bikeLight);
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.enterPersonalInfo(testData.checkout.firstName, testData.checkout.lastName, testData.checkout.zipCode);
  await checkoutPage.finishCheckout();
  await checkoutPage.expectSuccessMessage(testData.expected.checkoutSuccess);
});
