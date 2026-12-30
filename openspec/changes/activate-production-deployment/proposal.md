## Why

The six-page portfolio has completed owner testing. The historical Jekyll site still serves the origin. Replacing it requires a deliberate release decision and a way to prove which bytes reached Pages.

## What Changes

- Propose owner-only manual dispatch from protected main, separate validation and protected promotion, and serialized releases.
- Bind each decision to the exact candidate, evidence, immutable artifact and expiry. Preserve read-only PR validation.
- Require production verification, recovery and separate authorization for the v1.0.0 tag and GitHub Release.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `delivery` — Replace permissive dispatch with owner-controlled publication from current main only.
- `release-quality` — Define when approved promotion and verified release may proceed.

## Impact

Review [design](design.md), [delivery](specs/delivery/spec.md), [release quality](specs/release-quality/spec.md), [tasks](tasks.md) and [readiness](readiness.md). Approval of this proposal alone grants no implementation, production risk acceptance, deployment or release authority. No app, content, design, dependency or profile changes.
