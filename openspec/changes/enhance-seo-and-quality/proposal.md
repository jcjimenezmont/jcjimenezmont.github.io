## Why

Verify discoverability, accessibility and performance before release.

## What Changes

- Add metadata, sitemap and RSS. Crawl HTML and parse XML against mixed publication fixtures.
- Run automated accessibility scans in CI and document manual checks at 320, 768 and 1440 CSS pixels.
- Pin Lighthouse, Chrome, runner configuration, mobile viewport and throttling. Reset cache and storage per run, record settings and gate on each median.
- Remove fixtures, verify public copy and smoke-test the authorized root deployment and deep links.

## Capabilities

### New Capabilities

- `release-quality` — Verify discoverability, accessibility and performance before release.

### Modified Capabilities

None.

## Impact

Site-wide verification and metadata. Extend existing CI gates.
