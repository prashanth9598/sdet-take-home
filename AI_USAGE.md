# AI Usage

We use AI-assisted tooling on the job and have **no problem** with you using it
here. Being honest about *how* you used it tells us more than pretending you
didn't. There is no penalty for heavy use and no bonus for avoiding it — we're
interested in your judgment.

**Did you use AI tools on this exercise?** yes

If yes, briefly:

- **Which tools?** Cursor AI assistant.
- **Where did they help most?** Rapid diagnosis of flaky Cypress behavior (intercept timing and async command-chain issues), extracting a reusable typed stub helper, and drafting documentation structure (`FINDINGS.md`, `DESIGN.md`, and `SUBMISSION.md` sections).
- **What did I accept vs. reject or rewrite?** I accepted suggestions that preserved test intent and improved determinism (network-alias waiting, intercept-before-visit, and app-layer math fix). I rejected approaches that would weaken coverage (deleting assertions or using fixed `cy.wait(ms)` sleeps).
- **Anything I verified by hand** because I didn't fully trust the output? I manually reviewed each changed code path for correctness (API P&L math, Cypress intercept order, and async assertion flow) and validated that assertions still test user-visible behavior rather than implementation details.
