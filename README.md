# ParaBank test automation

[![Tests](https://github.com/marycodes92/e2e-test-playwright/actions/workflows/tests.yml/badge.svg)](https://github.com/marycodes92/e2e-test-playwright/actions/workflows/tests.yml)

UI, API and accessibility tests for [ParaBank](https://github.com/parasoft/parabank),
a demo online banking app, written with Playwright and TypeScript.

ParaBank is a practice application with real weaknesses, which makes it a good place
to show how I test a product that handles money.

## Highlights

- **32 tests** across API, UI and accessibility, plus an environment setup step.
- **7 defects documented** with severity, steps and impact
  ([bug reports](docs/BUG-REPORTS.md)), including exposed customer data, negative
  transfers and a $0.001 transfer that breaks an account.
- **Risk-based scope** written down in the [test strategy](docs/TEST-STRATEGY.md).
- **Repeatable:** a pinned container, a database reset, and new data for every test.
- **CI:** GitHub Actions runs quality checks and the full suite, and keeps the report.

## Quick start

You need Node.js 20 or newer and Docker.

```bash
npm ci
npx playwright install chromium
npm run app:up
npm test
npm run report
npm run app:down
```

## Commands

| Command               | What it does                       |
| --------------------- | ---------------------------------- |
| `npm test`            | Everything                         |
| `npm run test:smoke`  | Critical paths only (`@smoke`)     |
| `npm run test:api`    | API tests                          |
| `npm run test:ui`     | UI and accessibility tests         |
| `npm run test:headed` | UI tests with a visible browser    |
| `npm run test:debug`  | Step through with the inspector    |
| `npm run lint`        | ESLint, including Playwright rules |
| `npm run typecheck`   | TypeScript                         |

To test another instance, set `BASE_URL` (see [.env.example](.env.example)). The
database is only reset when the target is on your own machine.

## Structure

```
src/
  api/        REST client
  config/     environment settings
  data/       test data builder
  fixtures/   registered and signed-in customers, known-defect marker
  pages/      page objects
tests/
  setup/      waits for the app and resets data
  api/        business rules and access control
  ui/         customer journeys
  a11y/       WCAG 2.1 A/AA scan with a baseline
docs/         strategy and bug reports
```

## Design decisions

- **Set up through requests, test through the UI.** A signed-in customer is created
  by fixture, so only sign-up and sign-in tests go through those screens.
- **Check money twice.** The screen says it worked; the API confirms the balance.
- **Failing defects stay visible without blocking.** They are marked as expected
  failures and show in the report with their ID. In the terminal they appear with a
  `✘` but count as passed.
- **Accessibility by baseline.** Existing violations (missing labels, low contrast,
  no page language, missing alt text, unnamed link) are recorded; new ones fail.
- **One worker, on purpose.** See [PB-007](docs/BUG-REPORTS.md#pb-007).

## Author

**Mary Onuorah**, Senior QA Engineer
