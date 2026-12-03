# AI Worklog

## AI Tools and Workflow

I define the requirements and provide technical guidance. ChatGPT turns my instructions into concise, context-aware prompts for Codex, which implements the changes and runs the tests. I then review Codex's results, approve the changes or request further revisions if needed. Once the implementation is approved, I create a commit using GitHub Desktop.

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

### UI Feature Implementation

> Implement `FEATURE_NAME` as one UI feature per iteration. Read `AGENTS.md` and inspect the existing project architecture. Before implementation, check other accessible project repositories for the same feature or reusable patterns. Inspect the live application DOM and verify locators.
>
> Create the `PAGE_OBJECT_NAME` Page Object and the UI spec at `tests/ui/SPEC_NAME.spec.ts`.
>
> - Follow POM, encapsulation, and Separation of Concerns. Keep locator fields private readonly and reusable UI interactions in Page Objects. Keep assertions and scenario logic in specs.
> - Prefer user-facing locators. Use stable test IDs when appropriate and scope locators to the relevant container.
> - Reuse existing fixtures, centralized test data, and reusable types where appropriate. Apply strict TypeScript, DRY, KISS, and test isolation.
> - Cover positive and meaningful negative scenarios where appropriate. Do not invent artificial negative cases.
>
> Run typecheck and the relevant tests, then review the code against `AGENTS.md`. Report the changes and actual results. Avoid unrelated changes.

### API Structure — Key Prompts

> Use Playwright's native `APIRequestContext` for Restful Booker tests. Do not introduce API client classes. Keep API scenarios independent and put each scenario's assertions in its spec.
>
> Use one test-scoped `booking` fixture to authenticate, generate unique booking data, create the booking, and clean it up automatically. Validate the returned token and booking ID at runtime.
>
> Centralize `/auth` and `/booking` in `config/api-endpoints.ts`. Build dynamic booking URLs locally in the spec or fixture. Keep the `Booking` type in `types/booking.types.ts`.

### Requirements & Test Quality Audit

**Purpose:** Verify test quality and compliance with assignment requirements.

> Read `AGENTS.md` and the original assignment. Audit all existing UI and API tests.
>
> Check:
>
> - Required positive, negative and boundary coverage.
> - Meaningful business assertions.
> - POM usage and separation of test logic from Page Objects.
> - User-facing, stable, DOM-verified and scoped locators.
> - Web-first assertions, hard/soft assertions and native auto-waiting.
> - Test isolation, independence and parallel execution.
> - Native Playwright fixtures and APIRequestContext.
> - Independent API test data and reliable cleanup.
> - Appropriate data-driven testing and parameterization.
> - Bug reports for confirmed defects.
>
> Verify that tests cover actual requirements without unnecessary scenarios or redundant assertions.
>
> Run typecheck and the relevant existing test suites. Perform a code review and report findings with exact file references.
>
> Read-only audit. Do not modify files or add tests. Wait for approval.

### Architecture & Refactoring Audit

**Purpose:** Ensure simple, maintainable and consistent project architecture.

> Read `AGENTS.md` and inspect the entire project structure.
>
> Review:
>
> - POM, Separation of Concerns and encapsulation.
> - DRY, KISS, YAGNI and no overengineering.
> - Strict TypeScript and type safety. No unjustified `any`.
> - Centralized configuration, environment variables and base URLs.
> - Centralized shared test data and reusable types.
> - Native and custom typed fixtures where justified.
> - Appropriate hooks and test setup.
> - Duplicated code, unnecessary abstractions and misplaced responsibilities.
> - Naming, file organization and dependency necessity.
>
> Check whether shared logic belongs in Page Objects, fixtures, config, types or test-data. Keep scenario-specific data local.
>
> Compare the implementation with established Playwright and TypeScript best practices.
>
> Recommend only changes with a clear maintenance benefit. Identify exact files and explain why each change is justified.
>
> Read-only investigation. Do not modify files. Wait for approval.

### Security, Configuration & Delivery Audit

**Purpose:** Verify project security, execution configuration and delivery readiness.

> Read `AGENTS.md` and inspect project configuration, environment files, GitHub Actions and documentation.
>
> Check:
>
> - Environment variable validation and `.env.example`.
> - HTTPS for remote targets and protection of credentials and secrets.
> - `.gitignore` and sensitive data in logs, screenshots, traces and reports.
> - Playwright timeouts: test 30s, expect 10s, action/navigation defaults.
> - Retries, workers, reporters and failure artifacts.
> - HTML Report, screenshots and traces on failure.
> - GitHub Actions execution on push and CI report artifacts.
> - Minimum dependencies and `npm audit`.
> - README execution instructions, coverage and documented limitations.
> - AGENTS.md engineering rules.
> - AI_WORKLOG.md: genuine prompts, actual agent mistakes and verified corrections only.
> - Bug reports with reproducible steps, expected and actual results.
>
> Also verify our development workflow:
>
> - One feature per implementation iteration.
> - Typecheck and relevant tests after every iteration.
> - Code review after every iteration.
> - No unrelated changes or unnecessary functionality.
> - Commits and publishing through GitHub Desktop.
>
> Compare configuration and security practices with official documentation. Report gaps and prioritized recommendations.
>
> Read-only audit. Do not modify files, install dependencies, commit or push. Wait for approval.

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
