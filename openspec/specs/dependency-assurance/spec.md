# dependency-assurance Specification

## Purpose

Keep the static build reproducible and verify security fixes against real Astro diagnostics and rendering before accepting dependency updates.

## Requirements

### Requirement: Supported framework and audited dependencies
The dependency set SHALL use a supported Astro release fixed for GHSA-26w7-cxv4-gfx2 and account for every baseline and newly reported audit finding.

#### Scenario: Review the updated dependency tree
- **WHEN** reviewers compare fresh full and production-only reports against the initial 12 entries
- **THEN** the installed Astro version is outside the advisory range and each finding is mapped to a verified resolution or a documented residual risk requiring explicit review

### Requirement: Reproducible migration
The migration SHALL preserve credential-free installation, strict Astro diagnostics and static Tailwind rendering.

#### Scenario: Verify a candidate lockfile
- **WHEN** clean local and Ubuntu installs use the pinned Node version and npm ci
- **THEN** the lockfile remains unchanged and lint, format:check, check and build pass without credentials

#### Scenario: Exercise checker and rendering
- **WHEN** a temporary page assigns null to a string and is then corrected
- **THEN** Astro reports TS2322 without crashing, the corrected build renders the expected utility in preview and the final clean build excludes the fixture
