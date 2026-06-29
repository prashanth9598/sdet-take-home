# Submission Notes

**Candidate:** Venkat Prashanth Seethala
**Date:** 2026-06-29

## Time log

Timezone: UTC-5

| Part | Start | End | Time spent |
|---|---|---|---|
| Part 1 — Stabilize | 1:05 PM | 1:50 PM | 45 min |
| Part 2a — Helper | 1:50 PM | 2:10 PM | 20 min |
| Part 2b — Design write-up | 2:10 PM | 2:33 PM | 23 min |
| **Total** |  |  | **88 min** |

(If you went over 90 minutes, that's fine — just tell us where the time went.)
I tracked active implementation/write-up time. Additional time later was spent on environment-specific verification on a different machine (Windows/Cypress cache + `wmic.exe` behavior), outside the core take-home scope.

## Part 2a — which helper did you build, and why?

I implemented **Option A**: a reusable typed fixture/stub helper in `cypress/support/portfolios.ts`.

- Added `PortfolioResponse` / `PositionResponse` interfaces for typed test data.
- Added `stubPortfolios(portfolios, alias?)` to register `cy.intercept("GET", "/api/portfolios", ...)` and return a Cypress alias string.
- Used it in `cypress/e2e/dashboard.cy.ts` to drive a component-style test that renders a mocked portfolio state independent of backend seed data.

Why this helper: it removes repeated intercept boilerplate, keeps test intent focused on UI behavior, and makes it easy to model edge states via explicit data.

## How to run your submission

Setup is the same as provided in the README.

```bash
npm install
npx cypress install
npm test
```

`npm test` starts the API and runs the Cypress suite end-to-end.

If `npm test` exits due `wmic.exe` not being available on some Windows environments, run in two terminals instead:

```bash
# Terminal 1
npm run api

# Terminal 2
npx cypress run
```

## Notes for the reviewer

- I fixed one true application defect (`positionPnl` sign) and two test defects (intercept registration timing and async assertion ordering) to keep responsibility in the correct layer.
- I avoided fixed sleeps and used network aliases/retryable Cypress assertions for deterministic synchronization.
- Verification note: I ran the Cypress suite repeatedly after fixes and observed stable results (all 4 tests passing on consecutive runs).
- With more time, I would add one additional negative-path UI test around create validation/error handling and include CI artifacts parsing to produce richer failure summaries automatically.
