# Test strategy: ParaBank

## Objective

Give fast, trustworthy feedback on whether customers can access their accounts and
move money correctly, and make known risks visible to the team.

## Risk assessment

| Area                      | What can go wrong                          | Impact   | Coverage                 |
| ------------------------- | ------------------------------------------ | -------- | ------------------------ |
| Money movement            | Wrong amounts, overdraft, negative values  | Critical | API and UI               |
| Access control            | Other people's data exposed                | Critical | API                      |
| Sign-up and sign-in       | Customers locked out or wrongly let in     | High     | API and UI               |
| Bill pay, accounts, loans | Payments or products not created correctly | High     | UI, verified through API |
| Accessibility             | Customers unable to use public pages       | Medium   | Automated scan           |

## Approach

- **API first for rules.** Money and validation rules are tested at the API, where
  failures are quick to diagnose.
- **UI for journeys.** Each UI test covers one thing a customer does. Where money
  moves, the screen message is checked **and** the balance is confirmed by API.
- **Independent data.** Every test registers its own customer. No test depends on
  seed users or on another test's leftovers.
- **Controlled environment.** The app runs from a container image pinned by digest,
  and the database is reset before each run.

## Known defects

A test for an open defect states the **correct** behaviour and is marked as expected
to fail (`knownDefect`). The marker is applied only after setup and actions have run,
so environment problems still fail the build. When the defect is fixed the test
passes unexpectedly, the build fails, and the marker is removed.

## Running and gating

| Trigger         | Runs                                            |
| --------------- | ----------------------------------------------- |
| During work     | `npm run test:smoke`                            |
| Pull request    | Lint, format check, typecheck, full suite       |
| Merge to `main` | The same, with the HTML report kept for 14 days |

A change can merge when the quality checks pass and there are no unexpected results.

## Test execution constraints

The suite runs with one worker. ParaBank fails when accounts are created at the same
time ([PB-007](BUG-REPORTS.md#pb-007)), so parallel runs would produce failures that
say nothing about the feature under test.

## Out of scope

- Performance and load testing
- Penetration testing (only basic access-control checks are included)
- Firefox, WebKit and mobile viewports
- The SOAP services, investment positions and admin pages
- Manual accessibility testing: an automated scan finds only part of the problems

## What I would add next

1. Cross-browser and mobile projects for the smoke set.
2. Contract tests generated from the published OpenAPI description.
3. Coverage for transaction search and profile updates.
