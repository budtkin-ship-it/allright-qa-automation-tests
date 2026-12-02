# All Right QA automation standards

## Responsibilities

- Prioritize readability, KISS, and YAGNI. Choose the simplest solution that meets current requirements and avoid unnecessary regular expressions, abstractions, and complexity.
- Place UI specs in `tests/ui` and API specs in `tests/api`. Use the configured project base URL and relative paths for each target.
- Use classical Page Object Model encapsulation for UI coverage. Declare all locators in page and component objects as `private readonly`. Expose public methods for interactions and element assertions. Tests must not access Page Object locators directly. Specs define scenarios and expected outcomes, call Page Object methods, and assert URLs directly. Use fixtures for setup, resource ownership, and teardown.
- Keep helpers focused on repeated behavior. Add abstractions when a real caller needs them. Keep configuration and environment variable reads centralized.
- Centralize shared constants in a single module for their domain. Extract repeated interactions into reusable methods on the owning page or component object, and put setup shared by multiple specs in reusable native Playwright fixtures.

## UI locators and assertions

- Verify each locator against the actual DOM and accessibility semantics in the relevant page state. Prefer user-facing locators such as role with accessible name, label, and visible text. Use `getByTestId` with a verified, stable `data-test` value when it gives a clearer or more reliable locator.
- Scope locators to the relevant component when needed. Avoid selectors tied to DOM structure, styling classes, or element positions unless the structure or position is part of the behavior under test.
- Use native Playwright web-first assertions in Page Object assertion methods, such as `await expect(locator).toBeVisible()`, and preserve their built-in auto-retry behavior. Rely on Playwright auto-waiting for interactions. Wait for an observable condition when synchronization is necessary. Avoid arbitrary sleeps and forced actions by default.
- Use hard assertions for prerequisites and conditions that must hold before proceeding. Use soft assertions for independent checks when collecting multiple failures is valuable. Gate later actions with a hard assertion if they rely on those checks.

## Test design and data

- Use native Playwright Test fixtures and scoped hooks. Keep setup close to the tests that need it.
- Prefer explicit, readable test cases with simple names that describe the scenario. Use data-driven testing only when it meaningfully improves maintainability while preserving readability.
- Store shared test data, such as demo user credentials, in `test-data/`. Keep scenario-specific inputs and expected outcomes in the spec that uses them.
- Put shared type definitions in `types/` and import them with `import type`. Keep concrete test data values in `test-data/`.
- Keep tests independent across ordering, workers, and retries. Use the per-test `page` and `request` fixtures as appropriate. Avoid shared mutable state and dependencies between tests.
- Give each API test its own data. Track resources created by that test and clean them up through fixture teardown or `try`/`finally`, including after partial setup or assertion failures. Clean up only test-owned resources and surface unexpected cleanup failures.
- Keep TypeScript strict. Type fixtures and data at their boundaries, and validate external payloads before relying on their shape. Avoid `any` and unchecked casts.
- Prefer clear names and small, readable specs. Reuse repeated setup and interactions while keeping expected behavior visible. Prefer native Playwright and Node capabilities and keep dependencies minimal.

## Security

- Never commit real credentials, API keys, tokens, or other secrets. Use environment variables and GitHub Actions Secrets for sensitive configuration. Public demo credentials may be stored in test data.
- Exclude local environment files, authentication state, and generated test artifacts from Git. Avoid exposing sensitive data in logs, screenshots, traces, or reports.
- Use HTTPS for non-local targets and keep TLS verification enabled. Grant CI only the permissions each job needs.
- Check dependencies for known vulnerabilities with `npm audit`.
