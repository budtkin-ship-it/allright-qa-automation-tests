# All Right QA automation standards

## Responsibilities

- Prioritize readability, KISS, and YAGNI. Choose the simplest solution that meets current requirements and avoid unnecessary regular expressions, abstractions, and complexity.
- Place UI specs in `tests/ui` and API specs in `tests/api`. Use the configured project base URL and relative paths for each target.
- Page Objects encapsulate locator definitions and reusable UI interactions. Declare all locator fields as `private readonly`. Public methods may return `Locator` instances when needed by test assertions. Use fixtures for setup, resource ownership, and teardown.
- Use reusable Page Component Objects for repeated UI structures when they improve clarity. Scope each component's locators to its container.
- Keep helpers focused on repeated behavior. Add abstractions when a real caller needs them. Keep configuration and environment variable reads centralized.
- Centralize shared constants in a single module for their domain. Extract repeated interactions into reusable methods on the owning page or component object, and put setup shared by multiple specs in reusable native Playwright fixtures.
- **AI_WORKLOG.md maintenance**
  - Preserve the existing worklog structure. Create new sections or headings only when the user explicitly requests them or a change in the official assignment requires them.
  - Keep Key Prompts strictly curated to a maximum of 4 significant prompts representing major implementation stages or architectural decisions. Never add every Codex prompt automatically.
  - Do not record routine implementation requests, minor refinements, code style instructions, comments, validation steps, or documentation updates as separate prompts. Do not create sections for individual implementation iterations.
  - Update an existing key prompt only when it needs a meaningful correction. Add or replace a key prompt only when the user explicitly requests it or a genuinely significant new milestone justifies it.
  - Preserve the existing Identified AI Mistakes entries. Document only genuine mistakes with verified Issue / Detection / Fix details.

## UI locators and assertions

- Verify each locator against the actual DOM and accessibility semantics in the relevant page state. Prefer user-facing locators such as role with accessible name, label, and visible text. Use `getByTestId` with a verified, stable `data-test` value when it gives a clearer or more reliable locator.
- Scope locators to the relevant component when needed. Avoid selectors tied to DOM structure, styling classes, or element positions unless the structure or position is part of the behavior under test.
- Specs own scenario logic, expected values, and all `expect` assertions. Use native Playwright web-first assertions when available and `expect.poll()` for conditions such as image loading. Rely on Playwright auto-waiting for interactions. Wait for an observable condition when synchronization is necessary. Avoid arbitrary sleeps and forced actions by default.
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
