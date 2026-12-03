import { expect } from '@playwright/test';
import { test } from '../../fixtures/ui.fixture';
import { standardCredentials } from '../../test-data/users';

const productName = 'Sauce Labs Backpack';
const productPrice = '$29.99';
const checkoutInfo = { firstName: 'Jamie', lastName: 'Morgan', postalCode: '10001' };

test.beforeEach(async ({ loginPage, inventoryPage, cartPage, checkoutPage, page }) => {
  await loginPage.login(standardCredentials);
  await inventoryPage.addProductToCart(productName);
  await inventoryPage.openCart();

  await expect(page).toHaveURL('/cart.html');
  await expect(cartPage.getItem(productName).name).toBeVisible();
  await cartPage.proceedToCheckout();
  await expect(page).toHaveURL('/checkout-step-one.html');
  await expect(checkoutPage.getInformationTitle()).toBeVisible();
});

test('Complete checkout successfully', async ({ checkoutPage, page }) => {
  await checkoutPage.fillFirstName(checkoutInfo.firstName);
  await checkoutPage.fillLastName(checkoutInfo.lastName);
  await checkoutPage.fillPostalCode(checkoutInfo.postalCode);
  await checkoutPage.continueCheckout();

  await expect(page).toHaveURL('/checkout-step-two.html');
  await expect(checkoutPage.getOverviewTitle()).toBeVisible();
  const products = checkoutPage.getOverviewProducts();
  await expect.soft(products.name).toHaveText(productName);
  await expect.soft(products.price).toHaveText(productPrice);

  const { subtotal, tax, total } = checkoutPage.getTotals();
  await expect(subtotal).toHaveText('Item total: ' + productPrice);
  // Check that tax and total use a dollar sign and two decimal places.
  await expect(tax).toHaveText(/^Tax: \$\d+\.\d{2}$/);
  await expect(total).toHaveText(/^Total: \$\d+\.\d{2}$/);

  const displayedAmounts = await Promise.all([subtotal.innerText(), tax.innerText(), total.innerText()]);
  // Convert amounts to cents to avoid rounding issues.
  const [subtotalCents, taxCents, totalCents] = displayedAmounts.map((text) =>
    Number(text.split('$')[1].replace('.', '')),
  );
  expect(totalCents).toBe(subtotalCents + taxCents);

  await checkoutPage.finishCheckout();
  await expect(page).toHaveURL('/checkout-complete.html');
  const confirmation = checkoutPage.getConfirmation();
  await expect(confirmation).toBeVisible();
  await expect(confirmation).toHaveText('Thank you for your order!');
});

test('Validate required checkout fields', async ({ checkoutPage, page }) => {
  const error = checkoutPage.getError();
  await checkoutPage.continueCheckout();
  await expect(error).toHaveText('Error: First Name is required');

  await checkoutPage.fillFirstName(checkoutInfo.firstName);
  await checkoutPage.continueCheckout();
  await expect(error).toHaveText('Error: Last Name is required');

  await checkoutPage.fillLastName(checkoutInfo.lastName);
  await checkoutPage.continueCheckout();
  await expect(error).toHaveText('Error: Postal Code is required');
  await expect(page).toHaveURL('/checkout-step-one.html');
});

// DEFECT FOUND
// Checks that required fields reject spaces alone. This is a boundary case because spaces are characters but provide no meaningful input.
test('Reject whitespace-only checkout information', async ({ checkoutPage, page }) => {
  const spaces = '   ';
  await checkoutPage.fillFirstName(spaces);
  await checkoutPage.fillLastName(spaces);
  await checkoutPage.fillPostalCode(spaces);
  await checkoutPage.continueCheckout();

  await expect.soft(
    page,
    'Checkout must reject whitespace-only required fields and prevent navigation',
  ).toHaveURL('/checkout-step-one.html');

  await expect(
    checkoutPage.getError(),
    'A validation error must be displayed for whitespace-only input',
  ).toBeVisible();
});
