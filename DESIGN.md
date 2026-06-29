# Part 2b — CI & Alerting Design

No code required here — we want your reasoning.

## 1. Running this suite in GitHub Actions on every PR

```yaml
name: e2e-cypress

on:
  pull_request:
    branches: [ main ]

jobs:
  cypress-e2e:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx cypress install
      - name: Run Cypress against local API
        run: npm test
      - name: Upload Cypress artifacts (on failure)
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: cypress-artifacts
          path: |
            cypress/screenshots/**
            cypress/videos/**
```

Notes:
- Trigger on every PR into `main` for immediate feedback before merge.
- Use a single deterministic job first (keeps signal high and setup simple); expand to matrix by Node version or parallel shards only if runtime becomes a bottleneck.
- `npm test` already uses `start-server-and-test`, so API startup + health check + Cypress execution are chained. If tests fail, command exits non-zero and the job fails the PR check.
- Upload screenshots/videos only on failure so triage is fast without adding noise to successful runs.
- Optional hardening: set `concurrency` by branch name to cancel stale in-progress runs after new commits.

## 2. Failure summary to Slack (or structured JSON for alerting)

On a failed run, what would you post, and how do you keep it signal (not noise)?

- **What goes in the message:** repo/branch/commit SHA, PR number + author, failing spec names, number of failed tests vs total, first assertion error snippet, and a direct link to the GitHub Actions run + artifacts.
- **How it's triggered:** post only when the workflow result is `failure` (or `cancelled` due to infrastructure errors if desired), not on success. Prefer notifying for PR failures and `main` failures, but with different severity labels.
- **Keeping it useful:** deduplicate by `(workflow, branch, failing spec signature)` within a time window; send thread updates for repeated failures instead of new messages; only `@channel` on `main` failures or when failure count exceeds threshold; include ownership hints (CODEOWNERS or touched paths) so the right team is paged.
- **Structured JSON option:** emit a machine-readable summary artifact with keys like `run_url`, `pr`, `commit`, `failed_specs`, `failure_count`, `top_error`, and `timestamp` so external alerting/on-call tools can route and aggregate events consistently.
