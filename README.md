# All Right QA Automation Tests

## Bug Reports

### Checkout accepts spaces in all required fields

**Steps to reproduce**

1. Sign in to SauceDemo as `standard_user`.
2. Add Sauce Labs Backpack to the cart, open the cart, and click **Checkout**.
3. Enter three spaces in each required field: **First Name**, **Last Name**, and **Zip/Postal Code**.
4. Click **Continue**.

**Expected result:** Checkout rejects the whitespace-only entries and stays on **Checkout: Your Information**.

**Actual result:** Checkout accepts the entries and opens **Checkout: Overview**.
