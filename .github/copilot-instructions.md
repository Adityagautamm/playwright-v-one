# PALMS Playwright BDD - Copilot Instructions

## Project Overview

This is the PALMS Playwright BDD test automation framework. It uses TypeScript, Playwright, and playwright-bdd (Cucumber/Gherkin) to automate UI and API tests for the PALMS application.

## Language & Spelling

- Always use **Australian/British English** spelling in all code, comments, logs, and Gherkin.
- Examples: `organisation`, `authorise`, `colour`, `favourite`, `behaviour`, `cancelled`, `traveller`, `initialise`.
- Exception: Use American spelling when referencing Playwright/TypeScript API methods (e.g., `dialog`, `color` in CSS).

## Project Structure

- `src/pages/` — Page Object Model classes (locators + actions only, no assertions)
- `src/fixtures/` — Test fixtures and interfaces
- `src/fixtures/interfaces/` — API/integration data models
- `src/support/` — Helpers, utilities, enums, constants
- `src/support/enums/` — Business logic enums and types
- `src/database-queries/` — SQL database query functions
- `tests/ui/steps/` — BDD step definitions (assertions go here)
- `tests/ui/features/` — Gherkin feature files
- `tests/api/` — API test specs

## Key Conventions

### Reuse Over Duplication

- Always check existing step definitions, page objects, helpers, interfaces, and enums before creating new ones.
- Prefer parameterising existing steps over creating near-duplicate steps.
- Check `basic-helpers.ts` before suggesting external libraries.

### Page Object Model

- Page files: locators and actions against those locators.
- Step files: scenario steps, assertions (`expect(...)`), and calls to page object functions.
- Common steps (`common-steps.ts`): Steps reusable across multiple pages.

### Naming

- Files/Directories: kebab-case (e.g., `travel-officer-summary-page.ts`)
- Page classes: suffixed with "Page" (e.g., `TravelOfficerSummaryPage`)
- Methods/Variables: camelCase
- Constants: UPPER_CASE
- Selectors: descriptive purpose-based names (e.g., `validateButton`, `enterPnrTextBox`)

### Locator Strategy (Priority)

1. `getByTestId()` — Prefer `data-testid` first
2. Chained locators — Narrow down with Playwright chaining
3. Role/text-based — `getByRole()`, `getByText()`, `getByLabel()`
4. XPath — Last resort only

### BDD / Gherkin

- Feature files use `@TC-XXXXX` tags for test case IDs
- Follow Given-When-Then structure strictly
- Keep scenarios focused on a single behaviour
- Use Scenario Outlines for data-driven tests
- No implementation details in feature files (no selectors, no API endpoints)
- Steps should use parameterised strings (e.g., `'{string}'`) for reusability

### TypeScript

- Proper type annotations; avoid `any` where possible
- Use existing interfaces/types from `src/fixtures/interfaces/` and `src/support/enums/`
- Use `globalThis` for sharing state between steps

### Logging

- Use `logger.info()` (winston-based) for debugging info
- Log response bodies, user IDs, timestamps, and key state transitions
- Use `JSON.stringify()` when logging objects

### Test Isolation

- Each test must be independent
- Use API setup for test data (`I created an adhoc travel request via API`)
- Use `@skip` tag with a comment for disabled UI tests

## Continuous Learning

- After completing a task, save key learnings to memory (`/memories/repo/`) — e.g., patterns discovered, pitfalls encountered, or codebase conventions confirmed.
- Before starting a new task, check existing memories for relevant context from past sessions.
- Examples of what to record: new step patterns created, common locator strategies for specific pages, API setup quirks, database query patterns.
