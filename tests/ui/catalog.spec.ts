import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

test('Catalog displays product details', async ({ loginPage, inventoryPage }) => {
  const expectedProductCount = 6;
  const softExpect = expect.configure({ soft: true });
  await loginPage.login(standardCredentials);

  await expect(inventoryPage.getTitle()).toBeVisible();
  await expect(inventoryPage.getProducts()).toHaveCount(expectedProductCount);

  for (let index = 0; index < expectedProductCount; index++) {
    const { name, description, image, price, addToCart } = inventoryPage.getProduct(index);

    await softExpect(name).toBeVisible();
    // The name must contain at least one non-space character.
    await softExpect(name).toHaveText(/\S/);
    await softExpect(description).toBeVisible();
    // The description must also contain at least one non-space character.
    await softExpect(description).toHaveText(/\S/);

    await softExpect(image).toBeVisible();
    // Wait until the image has loaded successfully.
    await softExpect.poll(() =>
      image.evaluateAll(([img]) => img instanceof HTMLImageElement ? img.naturalWidth : 0)
    ).toBeGreaterThan(0);

    await softExpect(price).toBeVisible();
    // The price must start with a dollar sign and have exactly two decimal places.
    await softExpect(price).toHaveText(/^\$\d+\.\d{2}$/);
    // Convert the displayed price to a number and check that it is greater than zero.
    const priceText = await price.evaluateAll(([element]) => element?.textContent ?? '');
    softExpect(Number(priceText.replace('$', ''))).toBeGreaterThan(0);

    await softExpect(addToCart).toBeVisible();
  }
});
