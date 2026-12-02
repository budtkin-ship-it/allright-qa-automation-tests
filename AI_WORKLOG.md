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
