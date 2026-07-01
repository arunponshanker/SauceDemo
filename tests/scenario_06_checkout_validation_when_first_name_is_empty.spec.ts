import { test } from './fixtures.js';
import { config } from '../utils/config.js';
import { testData } from '../utils/testData.js';

test('Scenario 6 - Checkout shows validation when first name is missing', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.addProduct(config.products.backpack);
  await inventoryPage.openCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.continueWithEmptyFirstName(testData.checkout.lastName, testData.checkout.zipCode);
  await checkoutPage.expectValidationMessage('First Name is required');
});
