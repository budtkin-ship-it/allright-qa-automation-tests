import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import type { InventoryPage } from '../../pages/inventory.page';
import { standardCredentials } from '../../test-data/users';

const expectedProductCount = 6;
const softExpect = expect.configure({ soft: true });

test.beforeEach(async ({ loginPage, inventoryPage }) => {
  await loginPage.login(standardCredentials);
  await expect(inventoryPage.getProducts()).toHaveCount(expectedProductCount);
});

test('Sort product names A to Z', async ({ inventoryPage }) => {
  const names = inventoryPage.getProductNames();
  await expect(names).toHaveCount(expectedProductCount);
  // Build the expected order from the current catalog.
  const ascendingNames = (await names.allTextContents()).sort((a, b) => a.localeCompare(b));

  await softExpect(inventoryPage.getActiveSortOption()).toHaveText('Name (A to Z)');
  await softExpect(names).toHaveText(ascendingNames);
});

test('Sort product names Z to A', async ({ inventoryPage }) => {
  const names = inventoryPage.getProductNames();
  await expect(names).toHaveCount(expectedProductCount);
  const ascendingNames = (await names.allTextContents()).sort((a, b) => a.localeCompare(b));
  const descendingNames = [...ascendingNames].reverse();

  await inventoryPage.sortProducts('za');
  await softExpect(inventoryPage.getActiveSortOption()).toHaveText('Name (Z to A)');
  await softExpect(names).toHaveText(descendingNames);
});

test('Sort product prices low to high', async ({ inventoryPage }) => {
  await expectPriceOrder(inventoryPage, 'lohi');
});

test('Sort product prices high to low', async ({ inventoryPage }) => {
  await expectPriceOrder(inventoryPage, 'hilo');
});

async function expectPriceOrder(inventoryPage: InventoryPage, direction: 'lohi' | 'hilo'): Promise<void> {
  const prices = inventoryPage.getProductPrices();
  await expect(prices).toHaveCount(expectedProductCount);
  const currentPrices = await prices.allTextContents();
  // Sort a copy of the prices by their numeric values in the selected direction.
  const expectedPrices = [...currentPrices].sort((left, right) => {
    const difference = Number(left.replace('$', '')) - Number(right.replace('$', ''));
    return direction === 'lohi' ? difference : -difference;
  });

  await inventoryPage.sortProducts(direction);
  const expectedLabel = direction === 'lohi' ? 'Price (low to high)' : 'Price (high to low)';
  await softExpect(inventoryPage.getActiveSortOption()).toHaveText(expectedLabel);
  await expect(prices).toHaveText(expectedPrices);
}
