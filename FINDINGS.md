# Part 1 — Findings

## Issue 1

- **Symptom:** The test for "gaining position uses gain style" failed consistently; `AAPL` rendered with loss styling even though `currentPrice > costBasis`.
- **Root cause:** Application bug in P&L math. The API computed position P&L as `(costBasis - currentPrice) * quantity`, which inverts the sign.
- **Fix location:** **App fix** in `app/server.js` (`positionPnl`), corrected to `(currentPrice - costBasis) * quantity`.
- **How I verified:** Ran Cypress end-to-end and confirmed this assertion passes consistently in repeated runs (`npx cypress run` twice, 4/4 tests passing each run), plus manually re-checked seeded data math (`150.25 - 120.00 > 0`).

## Issue 2

- **Symptom:** The mocked-portfolios test intermittently/consistently rendered seeded backend data instead of stubbed data.
- **Root cause:** Test bug. `cy.intercept("GET", "/api/portfolios", ...)` was registered after `cy.visit("/")`, so the initial request fired before intercept existed.
- **Fix location:** **Test fix** in `cypress/e2e/dashboard.cy.ts`; moved stubbing before `cy.visit`, then waited on the alias.
- **How I verified:** In repeated full-suite runs (`npx cypress run` twice), the test consistently renders only `Mocked Fund` with exactly one portfolio card from the stubbed response.

## Issue 3

- **Symptom:** "creates a portfolio and confirms saved status" was flaky/failing due to `statusText` being `undefined` or stale.
- **Root cause:** Test bug from Cypress async misuse: status text was captured inside `.then()` but asserted synchronously outside command chain, before POST resolved.
- **Fix location:** **Test fix** in `cypress/e2e/dashboard.cy.ts`; aliased `POST /api/portfolios`, waited on network completion, and asserted `Saved` in Cypress chain.
- **How I verified:** In repeated full-suite runs (`npx cypress run` twice), the test consistently waits for `POST /api/portfolios` (`201`) then asserts `Saved` and the newly created portfolio name in the UI.

## Anything else you noticed

- Added a reusable typed helper (`cypress/support/portfolios.ts`) to stub portfolio-list responses with aliases. This reduced inline intercept boilerplate and made component-style rendering tests easier to read.
- Final pre-submit check: run the suite multiple times (for example, `npx cypress run` repeatedly) to confirm order-independent stability and keep the verification notes up to date.
