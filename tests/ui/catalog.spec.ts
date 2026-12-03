import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

test('Catalog displays product details', async ({ loginPage, inventoryPage }) => {
  const expectedProductCount = 6;
  await loginPage.login(standardCredentials);

  await expect(inventoryPage.getTitle()).toBeVisible();
  await expect(inventoryPage.getProducts()).toHaveCount(expectedProductCount);

  for (let index = 0; index < expectedProductCount; index++) {
    const { name, description, image, price, addToCart } = inventoryPage.getProduct(index);

    await expect.soft(name).toBeVisible();
    // The name must contain at least one non-space character.
    await expect.soft(name).toHaveText(/\S/);
    await expect.soft(description).toBeVisible();
    // The description must also contain at least one non-space character.
    await expect.soft(description).toHaveText(/\S/);

    await expect.soft(image).toBeVisible();
    // Wait until the image has loaded successfully.
    await expect.soft.poll(() =>
      image.evaluateAll(([img]) => img instanceof HTMLImageElement ? img.naturalWidth : 0)
    ).toBeGreaterThan(0);

    await expect.soft(price).toBeVisible();
    // The price must start with a dollar sign and have exactly two decimal places.
    await expect.soft(price).toHaveText(/^\$\d+\.\d{2}$/);
    // Convert the displayed price to a number and check that it is greater than zero.
    const priceText = await price.evaluateAll(([element]) => element?.textContent ?? '');
    expect.soft(Number(priceText.replace('$', ''))).toBeGreaterThan(0);

    await expect.soft(addToCart).toBeVisible();
  }
});
