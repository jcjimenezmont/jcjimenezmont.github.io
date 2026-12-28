## Why

Catch regressions immediately after bootstrap and control Pages releases.

## What Changes

- Run a required portfolio CI check on pull requests and pushes to main using .nvmrc, npm ci, lint, formatting validation, type checking and the production build.
- Pin actions to reviewed full commit SHAs, minimize permissions, manage concurrency and schedule weekly Dependabot updates for npm and GitHub Actions.
- Document recommended main protection and required checks. Prepare a disabled Pages workflow with approval and artifact safeguards. No publication until an approved homepage exists and release is separately enabled.

## Capabilities

### New Capabilities

- `delivery` — Catch regressions immediately after bootstrap and control Pages releases.

### Modified Capabilities

None.

## Impact

Portfolio automation and dependency maintenance only. No profile workflow changes.
