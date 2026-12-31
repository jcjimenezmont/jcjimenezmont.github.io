# release-quality Specification

## Purpose

Define how public pages are discovered and how performance, accessibility, dependency exposure and artifact integrity are verified before a separate release decision.

## Requirements

### Requirement: Page metadata and social sharing
Every public HTML route SHALL have a unique meaningful title and description, a single self-canonical resolved against the configured production site and consistent Open Graph and social card metadata.

#### Scenario: Crawl production output from a local origin
- **WHEN** the clean artifact is served on loopback and every HTML page is parsed
- **THEN** titles and descriptions are nonempty and unique, canonical and social URLs use the production origin and correct root paths, and no local host, fragment, query or index.html suffix leaks into canonical URLs

#### Scenario: Review icon and social artwork
- **WHEN** image metadata and favicon references are checked
- **THEN** each reference resolves to an approved asset of the expected type and dimensions, social imagery has alt text, pending assets produce no broken references and no unapproved SVG is included

### Requirement: Public discovery boundaries
The build SHALL emit a sitemap, robots.txt and RSS feed derived only from eligible public content.

#### Scenario: Current empty article collection
- **WHEN** no articles are published and Contact is disabled
- **THEN** the public blog index remains in the sitemap, Contact and article detail URLs are absent, robots.txt points to the production sitemap and the discoverable RSS channel validates with zero items

#### Scenario: Mixed publication states
- **WHEN** isolated inputs include more than three published articles, date ties, projects, drafts, omitted flags, escaped text and a source rename
- **THEN** parsed sitemap URLs exactly match eligible HTML routes once each, RSS contains all and only published articles in selector order with stable IDs, valid dates and escaped metadata, and the rename preserves public URLs

#### Scenario: Withdrawal and clean production rebuild
- **WHEN** entries become drafts or are deleted and a clean production artifact is generated
- **THEN** no stale route, draft, fixture, hidden metadata or nonexistent link remains in HTML, sitemap, robots.txt, social tags or RSS

### Requirement: Reproducible mobile performance
Each representative route SHALL achieve a mobile Lighthouse performance median of at least 90 out of 100 using three cold runs on the same artifact.

#### Scenario: Evaluate a page independently
- **WHEN** three valid sequential runs use the pinned toolchain and documented mobile settings with fresh profiles
- **THEN** all raw reports, runtime settings and scores are retained and only the unrounded middle score determines that page's result

#### Scenario: Prevent a false pass
- **WHEN** any page has fewer than three valid runs or its median is below 90
- **THEN** the gate cannot pass regardless of other pages' scores and no individual slow run is selectively replaced

#### Scenario: Review delivered resources
- **WHEN** network traces and the built asset inventory are inspected
- **THEN** raw and compressed resource sizes, font behavior, generated JavaScript and CSS, rendering costs and unexpected origins are recorded and unnecessary requests or dependencies are removed

### Requirement: Evidence-based accessibility assessment
The portfolio SHALL undergo automated and manual WCAG 2.2 Level A and AA assessment with explicit coverage limits.

#### Scenario: Automated checks and manual interaction
- **WHEN** every production route and isolated template is evaluated in both themes and representative responsive states
- **THEN** confirmed automated violations are resolved, manual keyboard, focus, contrast, zoom, reflow, touch, theme and no-script results are recorded and each exception has evidence

#### Scenario: Assistive technology coverage
- **WHEN** screen-reader, native Safari and physical-device checks are reviewed
- **THEN** tested combinations include versions and observations, unavailable checks are marked unverified with follow-up and no unsupported conformance claim is made

### Requirement: Dependency reassessment
Release review SHALL include current full and production-only dependency reports, upstream compatibility review and explicit owner disposition of residual risks.

#### Scenario: Reassess issue #6
- **WHEN** the earliest of 2027-01-04, SVG intake or production publication approaches
- **THEN** both reports are compared by advisory and path, compatible fixes are evaluated without forced fixes or incompatible overrides, and remaining exposure and mitigations are recorded for owner review before publication

#### Scenario: Incomplete or unapproved risk evidence
- **WHEN** an audit is unavailable, an exception has expired or any residual risk lacks current explicit approval
- **THEN** publication readiness is withheld and the blocker is reported

### Requirement: Static artifact and release controls
Quality validation SHALL preserve protected main, required Portfolio CI, read-only pull requests and disabled publication until separately authorized. Each release SHALL pass all quality gates on its exact revision and promote only its verified artifact.

#### Scenario: Inspect a release candidate
- **WHEN** the candidate is built and its manifest, public routes, metadata, assets, internal links and fragments are checked
- **THEN** direct loads and internal targets resolve, the owner can trace evidence to the exact artifact and credentials, private data, drafts, test content or unexpected files block readiness

#### Scenario: Review activation and rollback without deploying
- **WHEN** all quality evidence and the proposed runbook are reviewed
- **THEN** the runbook identifies approval gates, checked artifact, smoke tests, rollback triggers, recovery and first-release fallback, and no deployment, permission escalation or branch protection change occurs

#### Scenario: Workflow or documentation changes
- **WHEN** a release revision differs only in automation or documentation
- **THEN** repeat the gates and compare every generated path and byte with the reviewed manifest before carrying forward applicable manual results, blocking differences until investigated and retested

#### Scenario: Verify publication
- **WHEN** promotion succeeds
- **THEN** verify HTTPS, six routes, discovery, assets, metadata, interactions and privacy against the approved inventory and record deployment identity before separately authorized tagging and release at the deployed SHA

#### Scenario: Production verification fails
- **WHEN** smoke checks fail or exposure is suspected
- **THEN** stop release creation, initiate containment and approved recovery, and repeat verification before resuming
