import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

test('Login with valid credentials', async ({ loginPage, inventoryPage, page }) => {
  await loginPage.login(standardCredentials);

  await expect(page).toHaveURL('/inventory.html');
  await expect(inventoryPage.getTitle()).toBeVisible();
});

test('Login with incorrect password', async ({ loginPage }) => {
  await loginPage.login({ ...standardCredentials, password: 'incorrect_password' });

  const error = loginPage.getError();
  await expect(error).toBeVisible();
  await expect(error).toHaveText(
    'Epic sadface: Username and password do not match any user in this service',
  );
});

test('Login with empty credentials', async ({ loginPage }) => {
  await loginPage.login({ username: '', password: '' });

  const error = loginPage.getError();
  await expect(error).toBeVisible();
  await expect(error).toHaveText('Epic sadface: Username is required');
});
