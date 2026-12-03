import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

const backpackName = 'Sauce Labs Backpack';
const bikeLightName = 'Sauce Labs Bike Light';
const softExpect = expect.configure({ soft: true });

test.beforeEach(async ({ loginPage, inventoryPage, cartPage, page }) => {
  await loginPage.login(standardCredentials);
  await inventoryPage.addProductToCart(backpackName);
  await inventoryPage.addProductToCart(bikeLightName);
  await inventoryPage.openCart();

  await expect(page).toHaveURL('/cart.html');
  await expect(cartPage.getItems()).toHaveCount(2);
  await expect(cartPage.getItem(backpackName).name).toBeVisible();
  await expect(cartPage.getItem(bikeLightName).name).toBeVisible();
});

test('Add multiple products to the cart', async ({ cartPage }) => {
  const backpack = cartPage.getItem(backpackName);
  await softExpect(backpack.quantity).toHaveText('1');
  await softExpect(backpack.description).toHaveText(
    'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
  );
  await softExpect(backpack.price).toHaveText('$29.99');
  await softExpect(backpack.remove).toBeVisible();
  await softExpect(backpack.remove).toBeEnabled();
});

test('Remove a product from the cart', async ({ cartPage }) => {
  const backpack = cartPage.getItem(backpackName);
  await backpack.remove.click();

  await expect(cartPage.getItems()).toHaveCount(1);
  await expect(backpack.name).toHaveCount(0);
  await expect(cartPage.getItem(bikeLightName).name).toBeVisible();
});
