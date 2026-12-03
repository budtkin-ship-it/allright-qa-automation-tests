# All Right QA Automation Tests

## How to Run

Use Node.js 22.1 or later and npm. Run commands from the repository root.

### UI Tests

The suite requires network access to [SauceDemo](https://www.saucedemo.com).

```sh
npm ci
npx playwright install chromium
npm run typecheck
npm run test:ui
npm run report
```

```sh
# Run the login spec
npx playwright test login.spec.ts

# Run one login test by title
npx playwright test login.spec.ts --grep "Login with valid credentials"

# Run the cart spec with the browser visible
npx playwright test cart.spec.ts --headed

# Run one sorting test with the browser visible
npx playwright test sorting.spec.ts --grep "Sort product names Z to A" --headed
```

### API Tests

The suite requires network access to the configured Restful Booker API.

```sh
npm ci
npm run typecheck
npm run test:api
npx playwright test tests/api/booking.spec.ts --project=api
```

## Test Coverage

### UI Tests

- **Login — Positive:** The standard user signs in and reaches the inventory.
- **Login — Negative:** Incorrect passwords and empty credentials are rejected.
- **Catalog — Positive:** Six products display names, descriptions, loaded images, positive prices, and Add to cart buttons.
- **Sorting — Positive:** Verify default A–Z name order, then switch to Z–A. Verify low-to-high price order, including duplicate prices.
- **Cart — Positive:** Add two products and verify cart details. Remove one product and verify the other remains.
- **Checkout — Positive:** Complete an order and verify the product, subtotal, tax, total, and confirmation.
- **Checkout — Negative:** Verify the required-field errors for omitted first name, last name, and postal code.
- **Checkout — Negative:** Whitespace-only entries should be rejected. The test currently fails because checkout accepts them.

### API Tests

- **Authentication — Positive:** Authenticate with valid credentials and verify the token.
- **Authentication — Negative:** Reject invalid credentials.
- **Booking — Positive:** Create a booking, retrieve it, and verify the stored details.
- **Booking — Positive:** Update an existing booking and verify the changes persist.
- **Booking — Positive:** Delete an existing booking and verify a subsequent GET returns HTTP 404.
- **Booking — Negative:** Retrieve a non-existent booking and verify HTTP 404.
- **Booking — Negative:** Reject an unauthenticated booking update and verify the original data remains unchanged.

## Out of Scope

### UI Tests

- UI coverage is limited to Chromium and the standard SauceDemo user. Other browsers, user roles, and device profiles are outside the current suite.
- High-to-low price sorting, checkout cancellation, and checkout validation beyond the documented cases are outside the current suite.

## Bug Reports

### Checkout accepts spaces in all required fields

**Steps to reproduce**

1. Sign in to SauceDemo as `standard_user`.
2. Add Sauce Labs Backpack to the cart, open the cart, and click **Checkout**.
3. Enter three spaces in each required field: **First Name**, **Last Name**, and **Zip/Postal Code**.
4. Click **Continue**.

**Expected result:** Checkout rejects whitespace-only entries, displays a validation error, and stays on **Checkout: Your Information**.

**Actual result:** Checkout accepts whitespace-only entries and proceeds to **Checkout: Overview**.

**Related automated test:** `Reject whitespace-only checkout information` (`tests/ui/checkout.spec.ts`)
