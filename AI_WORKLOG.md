# AI Worklog

## AI Tools and Workflow

I define the requirements and provide technical guidance. ChatGPT turns my instructions into concise, context-aware prompts for Codex, which implements the changes and runs the tests.

## Agent Instructions

Follow the repository’s engineering standards in [AGENTS.md](./AGENTS.md).

## Key Prompts

### Framework Initialization

> Initialize the All Right QA automation framework in the current repository.
>
> - Use npm, strict TypeScript, and native Playwright Test for UI and API testing.
> - Configure separate UI and API projects with centralized base URLs: [https://www.saucedemo.com](https://www.saucedemo.com) and   [https://restful-booker.herokuapp.com](https://restful-booker.herokuapp.com).
> - Centralize configuration and environment variables. Include .env.example and .gitignore.
> - Configure HTML reporting, failure screenshots, traces, and sensible local/CI execution settings.
> - Configure data-test as the test ID attribute.
>
> Create AGENTS.md defining engineering standards:
>
> - Page Object Model and separation of responsibilities.
> - User-facing locators first, verified against the actual DOM.
> - DRY, test isolation, strict typing, and maintainability.
> - Native Playwright fixtures, auto-waiting, and web-first assertions.
> - Appropriate hard and soft assertions.
> - Independent API test data and reliable cleanup.
> - No arbitrary waits, duplicated configuration, unnecessary dependencies, or overengineering.
>
> Create AI_WORKLOG.md to document the actual AI-assisted development process.
>
> Install dependencies and Chromium. Validate TypeScript and Playwright configuration.
>
> Do not implement test scenarios or CI workflows yet.

### SauceDemo Login

> Read AGENTS.md and follow the existing project configuration.
>
> Implement only the SauceDemo login feature:
>
> - Successful login with standard_user.
> - Login with an incorrect password.
> - Login with empty credentials.
>
> Create LoginPage and tests/ui/login.spec.ts.
>
> Verify locators against the actual DOM, prioritizing user-facing locators. Apply POM, DRY, strict typing, centralized credentials and test data, test isolation, and web-first assertions. Use fixtures and hooks only where justified.
>
> Verify successful navigation and meaningful error messages in negative scenarios.

### Page Object Architecture

> Read AGENTS.md and refactor the catalog implementation according to our agreed Page Object architecture.
>
> - All Page Object locators must be private readonly.
> - InventoryPage exposes getTitle(), getProducts(), and getProduct(index).
> - getProduct(index) returns an object containing locators scoped to the corresponding product container: name, description, image, price, and addToCart.
> - Do not expose public locator fields.
> - Do not introduce a separate ProductCard component or unnecessary abstractions.
> - All expect assertions belong exclusively in test specs.
> - Page Objects encapsulate locator definitions and reusable UI interactions.
> - Specs own expected values, assertions, and scenario logic.
> - Apply these principles consistently to LoginPage and InventoryPage.
> - Preserve existing test coverage and prioritize readability, simplicity, and maintainability.

## Identified AI Mistakes

### Issue #1 — Shared credentials inside the test file

- **Issue:** Shared login credentials are defined in `login.spec.ts`.
- **Detection:** During code review, I noticed that other UI tests would need the same credentials.
- **Fix:** Centralized the standard demo credentials in `test-data/users.ts` and the reusable `Credentials` type in `types/credentials.types.ts`. Each negative test contains its own inputs and expected error. Typecheck and all three login tests passed.

### Issue #2 — Fixture inside the test file

- **Issue:** The `LoginPage` fixture is defined in `login.spec.ts`.
- **Detection:** During code review, I noticed that other UI tests would benefit from reusing this fixture.
- **Fix:** `fixtures/ui.fixture.ts` supplies typed `LoginPage` and `InventoryPage` fixtures. The login spec receives its page objects through these fixtures. Typecheck and all three login tests passed.

### Issue #3 — Incomplete login validation

- **Issue:** Successful login is verified only by checking the URL.
- **Detection:** During code review, I noticed that the URL alone does not confirm that the inventory page loaded correctly.
- **Fix:** The valid-credentials test asserts the inventory URL and the visible, DOM-verified `Products` title through the shared `InventoryPage` fixture. Typecheck and all three login tests passed.

### Issue #4 — Public Page Object locators

- **Issue:** `InventoryPage` exposed locators through public `readonly` properties.
- **Detection:** Manual code review.
- **Fix:** `InventoryPage` keeps its title and product locator fields `private readonly` and exposes locators through `getTitle()`, `getProducts()`, and `getProduct(index)`. `LoginPage` follows the same pattern with `getError()`. `npm run typecheck` and all four UI tests passed against SauceDemo in Chromium.

### Issue #5 — Assertions inside Page Component Object

- **Issue:** `ProductCard` contained `expect` assertions, mixing data retrieval with test validation.
- **Detection:** Manual architectural review.
- **Fix:** Removed `ProductCard` and its file. `catalog.spec.ts` owns all catalog assertions and uses native locator matchers and `expect.poll()` for image loading. `npm run typecheck` and all four UI tests passed against SauceDemo in Chromium.
