import { test } from './fixtures.js';
import { config } from '../utils/config.js';

test('Scenario 7 - Products are displayed from low price to high price', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.sortBy('lohi');
  await inventoryPage.expectProductsSortedAscending();
});
