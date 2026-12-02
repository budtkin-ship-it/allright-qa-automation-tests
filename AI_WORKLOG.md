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
> - Configure separate UI and API projects with centralized base URLs: [https://www.saucedemo.com](https://www.saucedemo.com) and [https://restful-booker.herokuapp.com](https://restful-booker.herokuapp.com).
> - Centralize configuration and environment variables. Include .env.example and .gitignore.
> - Configure HTML reporting, failure screenshots, traces, and sensible local/CI execution settings.
> - Configure data-test as the test ID attribute.
>
> Create AGENTS.md defining our engineering standards:
>
> - Page Object Model and separation of responsibilities.
> - User-facing locators first, verified against the actual DOM. Stable test IDs when appropriate.
> - DRY, test isolation, strict typing, and maintainability.
> - Native Playwright fixtures, hooks, parameterization, auto-waiting, and web-first assertions.
> - Appropriate use of hard and soft assertions.
> - Independent API test data and reliable cleanup.
> - No arbitrary waits, duplicated configuration, unnecessary dependencies, or overengineering.
>
> Create AI_WORKLOG.md and record this actual prompt. Document only genuine agent mistakes and corrections during subsequent iterations.
>
> Install dependencies and Chromium. Validate TypeScript and Playwright configuration.
>
> Do not implement test scenarios or CI workflows yet. Do not create unnecessary placeholder files, commit, or push.
>
> Report the resulting file structure, architectural decisions, validation results, and any issues.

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
>
> Run typecheck and all login tests. Record the actual prompt and any genuine agent mistakes in AI_WORKLOG.md.
>
> Do not implement other features, add unnecessary abstractions or dependencies, commit, or push.
>
> Report the implementation and validation results.

### SauceDemo Login Review Fixes

> Read AGENTS.md and address the three documented issues in AI_WORKLOG.md:
>
> - Move shared credentials to test-data/users.ts.
> - Move the typed LoginPage fixture to fixtures/ui.fixture.ts for reuse in upcoming UI tests.
> - Strengthen successful login validation by checking a meaningful inventory page element using a DOM-verified locator and POM.
>
> Update AGENTS.md to explicitly require centralized shared constants, reusable methods and fixtures, and separation of shared and scenario-specific test data.
>
> Run typecheck and all three login tests.
>
> Record this key prompt under Key Prompts in AI_WORKLOG.md and update the existing Fix entries with actual changes and validation results.
>
> Preserve the existing coverage. No additional tests, unnecessary abstractions, dependencies, commits, or pushes.

### SauceDemo Login Readability Refactor

> Read AGENTS.md and refactor the existing login implementation based on our code review.
>
> - Replace username and password getByLabel() locators with getByPlaceholder(), matching the actual DOM.
> - Keep the existing Login button and InventoryPage title locators. Verify the error alert locator against the live DOM.
> - Extract a reusable Credentials type into test-data/users.ts.
> - Add InventoryPage to the shared UI fixture. Remove direct Page Object instantiation from login.spec.ts.
> - Remove the rejectedLogins array and for loop. Use three explicit, independent tests:
>   - Login with valid credentials
>   - Login with incorrect password
>   - Login with empty credentials
> - Keep shared credentials centralized and scenario-specific data inside the corresponding tests.
> - Preserve existing URL, visibility, and error message assertions.
>
> Update AGENTS.md to emphasize readability, simple test naming, and explicit test cases over unnecessary parameterization. Use data-driven testing only when it meaningfully improves maintainability without reducing readability.
>
> Record this prompt under Key Prompts in AI_WORKLOG.md. Update existing issue fixes based on actual results. Document any newly confirmed locator mistakes using the agreed Issue / Detection / Fix format. Do not invent issues.
>
> Run typecheck and all three login tests. Report the changes and validation results.
>
> Do not implement other features, add unnecessary abstractions or dependencies, commit, or push.

### Environment Loading and Credentials Type

> Read AGENTS.md and apply two small architectural improvements:
>
> - Simplify config/env.ts using existsSync() for optional .env loading. Preserve URL validation, environment overrides, default URLs, and CI detection.
> - Create types/credentials.types.ts and move the Credentials type there.
> - Keep actual credential values in test-data/users.ts.
> - Update all affected imports.
> - Update AGENTS.md to reflect the separation of type definitions and test data.
>
> Run typecheck and all three login tests. Record this prompt under Key Prompts in AI_WORKLOG.md.
>
> Do not change test logic, coverage, dependencies, or unrelated files. No commits or pushes.

### Classical Page Object Model Encapsulation

> Read AGENTS.md and refactor the existing Page Objects to follow classical POM encapsulation.
>
> - Make all locators private readonly.
> - Expose public methods for interactions and element assertions.
> - Add expectTitleVisible() to InventoryPage.
> - Add expectErrorVisible() and expectErrorText(expectedError: string) to LoginPage.
> - Update login.spec.ts to use these public methods instead of accessing locators directly.
> - Preserve native Playwright web-first assertions and auto-retry behavior.
> - Keep URL assertions in the test spec.
>
> Update AGENTS.md to establish classical POM encapsulation as the project standard, replacing any conflicting rules.
>
> Run typecheck and all three login tests. Record this architectural decision and prompt in AI_WORKLOG.md.
>
> Preserve existing test coverage. No unnecessary abstractions, dependencies, commits, or pushes.

**Decision:** Page Objects keep locators private and expose public methods for interactions and element assertions. Element assertions use native Playwright matchers to retain auto-retry. Specs own scenario inputs, expected messages, and URL assertions.

## Identified AI Mistakes

### Issue #1 — Shared credentials inside the test file

- **Issue:** Shared login credentials are defined in `login.spec.ts`.
- **Detection:** During code review, I noticed that other UI tests would need the same credentials.
- **Fix:** Centralized the standard demo credentials and reusable `Credentials` type in `test-data/users.ts`. Each negative test contains its own inputs and expected error. Typecheck and all three login tests passed.

### Issue #2 — Fixture inside the test file

- **Issue:** The `LoginPage` fixture is defined in `login.spec.ts`.
- **Detection:** During code review, I noticed that other UI tests would benefit from reusing this fixture.
- **Fix:** `fixtures/ui.fixture.ts` supplies typed `LoginPage` and `InventoryPage` fixtures. The login spec receives its page objects through these fixtures. Typecheck and all three login tests passed.

### Issue #3 — Incomplete login validation

- **Issue:** Successful login is verified only by checking the URL.
- **Detection:** During code review, I noticed that the URL alone does not confirm that the inventory page loaded correctly.
- **Fix:** The valid-credentials test asserts the inventory URL and the visible, DOM-verified `Products` title through the shared `InventoryPage` fixture. Typecheck and all three login tests passed.
