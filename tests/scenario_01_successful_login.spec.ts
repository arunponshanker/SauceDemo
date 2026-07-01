import { test } from './fixtures.js';
import { config } from '../utils/config.js';
import { testData } from '../utils/testData.js';

test('Scenario 1 - Successful login shows the inventory page', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.expectTitle(testData.expected.inventoryTitle);
  await inventoryPage.expectCartCount(0);
});
