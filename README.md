# All Right QA Automation Tests

## How to Run

Use Node.js 22.1 or later and npm. Run all commands from the repository root.

The tests require network access to [SauceDemo](https://www.saucedemo.com) and the [Restful Booker API](https://restful-booker.herokuapp.com/apidoc).

### Setup

After cloning the repository, install dependencies:

```
npm ci
```

For UI tests or the full suite, install Chromium:

```
npx playwright install chromium
```

API tests do not require Chromium.

### Run Tests

Choose the suite you want to execute:

**All tests (UI + API)**

```
npm test
```

**UI tests only**

```
npm run test:ui
```

**API tests only**

```
npm run test:api
```

### TypeScript Check

```
npm run typecheck
```

### View HTML Report

After a test run, Playwright generates an HTML report in `playwright-report/`.

Open the report with:

```
npm run report
```

### View CI Report

Every push triggers the GitHub Actions workflow.

1. Open the repository's [Actions tab](https://github.com/budtkin-ship-it/allright-qa-automation-tests/actions).
2. Select a Playwright workflow run.
3. Download `playwright-report` from the **Artifacts** section.

A GitHub account with repository read access is required to download artifacts.

## Test Coverage

### UI Tests

- **Login — Positive:** The standard user signs in and reaches the inventory.
- **Login — Negative:** Incorrect passwords and empty credentials are rejected.
- **Catalog — Positive:** Six products display names, descriptions, loaded images, positive prices, and Add to cart buttons.
- **Sorting — Positive:** Verify default A–Z name order, then switch to Z–A. Verify low-to-high price order, including duplicate prices.
- **Cart — Positive:** Add two products and verify cart details. Remove one product and verify the other remains.
- **Checkout — Positive:** Complete an order and verify the product, subtotal, tax, total, and confirmation.
- **Checkout — Negative:** Verify the required-field errors for omitted first name, last name, and postal code.
- **Checkout — Boundary:** Whitespace-only entries should be rejected. The test currently fails because checkout accepts them.

### API Tests

- **Authentication — Positive:** Authenticate with valid credentials and verify the token.
- **Authentication — Negative:** Reject invalid credentials.
- **Booking — Positive:** Create a booking, retrieve it, and verify the stored details.
- **Booking — Positive:** Update an existing booking and verify the changes persist.
- **Booking — Positive:** Delete an existing booking and verify a subsequent GET returns HTTP 404.
- **Booking — Negative:** Retrieve a non-existent booking and verify HTTP 404.
- **Booking — Negative:** Reject an unauthenticated booking update and verify the original data remains unchanged.

## Out of Scope

**UI Tests**

- UI coverage is limited to Chromium and the standard SauceDemo user. Other browsers, user roles, and device profiles are outside the current suite.
- High-to-low price sorting, checkout cancellation, and checkout validation beyond the documented cases are outside the current suite.

**API Tests**

- Coverage is limited to the Authentication and Booking scenarios listed above. Other API endpoints and resources are outside the current suite.
- Performance and load testing are outside the current suite.

**GitHub Actions**

- The workflow runs automatically on `push` only. Manual (`workflow_dispatch`) and pull request (`pull_request`) triggers are not configured.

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
