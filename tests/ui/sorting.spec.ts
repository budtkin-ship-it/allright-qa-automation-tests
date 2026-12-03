import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

const expectedProductCount = 6;
const softExpect = expect.configure({ soft: true });

test.beforeEach(async ({ loginPage, inventoryPage }) => {
  await loginPage.login(standardCredentials);
  await expect(inventoryPage.getProducts()).toHaveCount(expectedProductCount);
});

test('Sort product names Z to A', async ({ inventoryPage }) => {
  const names = inventoryPage.getProductNames();
  const activeSortOption = inventoryPage.getActiveSortOption();
  await expect(names).toHaveCount(expectedProductCount);
  const currentNames = (await names.allTextContents()).map((name) => name.trim());
  expect(currentNames.every((name) => /\S/.test(name)), 'Every product name must contain text').toBe(true);

  const ascendingNames = [...currentNames].sort((left, right) => left.localeCompare(right, 'en'));
  const descendingNames = [...ascendingNames].reverse();

  await softExpect(activeSortOption).toHaveText('Name (A to Z)');
  await expect(names).toHaveText(ascendingNames);

  await inventoryPage.sortProducts('za');
  await softExpect(activeSortOption).toHaveText('Name (Z to A)');
  await expect(names).toHaveText(descendingNames);
});

test('Sort product prices low to high', async ({ inventoryPage }) => {
  const prices = inventoryPage.getProductPrices();
  await expect(prices).toHaveCount(expectedProductCount);
  const currentPrices = (await prices.allTextContents()).map((price) => price.trim());
  // Check that each price contains only digits and follows the dollar format.
  expect(currentPrices.every((price) => /^\$\d+\.\d{2}$/.test(price)), 'Every price must use dollar format').toBe(true);
  // Sort prices by their numeric amounts.
  const expectedPrices = [...currentPrices].sort((left, right) => Number(left.slice(1)) - Number(right.slice(1)));

  await inventoryPage.sortProducts('lohi');
  await softExpect(inventoryPage.getActiveSortOption()).toHaveText('Price (low to high)');
  await expect(prices).toHaveText(expectedPrices);
});
