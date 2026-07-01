import { test } from './fixtures.js';
import { config } from '../utils/config.js';

test('Scenario 2 - Locked out user gets a validation error', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login(config.users.locked.username, config.users.locked.password);
  await loginPage.expectErrorVisible('Epic sadface');
});
