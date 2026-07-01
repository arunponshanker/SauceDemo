import { test, expect } from './fixtures.js';
import { config } from '../utils/config.js';

test('Scenario 8 - Logging out returns the user to the login page', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.standard.username, config.users.standard.password);
  await inventoryPage.logout();
  await expect(loginPage.loginButton, 'User should return to the login page after logout').toBeVisible();
});
