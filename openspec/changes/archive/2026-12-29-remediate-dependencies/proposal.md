## Why

The bootstrap audit flagged 12 package entries, including a critical Astro advisory affecting AVIF processing. The static site currently has no pages. Assess developer and build exposure independently of published assets.

## What Changes

- Reconcile the original audit with fresh full and production-only audits. Trace each direct and inherited finding and assess reachability.
- Migrate from Astro 6.4.8 to a supported release containing the fix for [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2). Evaluate Astro 7.2.8 or newer against all advisories before selecting an exact version.
- Review [Astro 7 migration requirements](https://docs.astro.build/en/guides/upgrade-to/v7/), Node compatibility, the language server override and build tooling.
- Verify reproducible installs, regression behavior and record any residual risks for explicit review.

## Capabilities

### New Capabilities
- `dependency-assurance` — Auditable, targeted dependency remediation and regression evidence.

### Modified Capabilities

None. Retain the static site contract.

## Impact

Future work may update package manifests, lockfile, compatible tooling configuration and the Astro 6 convention in AGENTS.md. No implementation in this proposal. No forced fixes, broad upgrades, site features, deployment or CI permission changes.
