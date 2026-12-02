import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

test('Login with valid credentials', async ({ loginPage, inventoryPage, page }) => {
  await loginPage.login(standardCredentials);

  await expect(page).toHaveURL('/inventory.html');
  await inventoryPage.expectTitleVisible();
});

test('Login with incorrect password', async ({ loginPage }) => {
  await loginPage.login({ ...standardCredentials, password: 'incorrect_password' });

  await loginPage.expectErrorVisible();
  await loginPage.expectErrorText(
    'Epic sadface: Username and password do not match any user in this service',
  );
});

test('Login with empty credentials', async ({ loginPage }) => {
  await loginPage.login({ username: '', password: '' });

  await loginPage.expectErrorVisible();
  await loginPage.expectErrorText('Epic sadface: Username is required');
});
