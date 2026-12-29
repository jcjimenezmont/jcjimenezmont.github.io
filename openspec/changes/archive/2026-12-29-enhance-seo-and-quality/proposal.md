## Why

Before publication, verify what a reader, search engine or feed client can actually reach in the production build. Give the owner reproducible performance results, an accessibility assessment and a security decision for the exact revision under review.

## What Changes

**Proposed for review.** Approval would authorize the quality work and release documentation only. Production deployment remains disabled. Publishing requires a separate owner decision and reviewed activation change.

- Give every public HTML page a distinct title and description, a canonical URL from the configured Astro site, Open Graph metadata and social card metadata.
- Generate a public-route sitemap, robots.txt and an engineering article RSS feed. Cross-check them against the built site and publication selectors.
- Gate each representative page on a mobile Lighthouse performance median of at least 90 from three cold runs. Record the pinned environment, all scores and asset costs.
- Automate accessibility checks and document manual WCAG 2.2 Level A and AA assessment, including keyboard, screen-reader and device coverage. List evidence gaps explicitly.
- Run fresh full and production-only dependency audits, reassess [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) and obtain explicit owner approval for remaining publication risks.
- Validate the final artifact, document activation and rollback, and preserve branch protection and the required **Portfolio CI** check.

### Decisions proposed for approval

1. Include the empty Engineering Blog index because it is a real public page. Serve a valid empty RSS channel until the first article is published. Omit Contact while its route is absent.
2. Review a locally hosted JC. raster favicon and a 1200 × 630 PNG social preview using the approved palette and typography. Require owner approval of artwork and alternative text before use. Do not invent artwork URLs or introduce SVG.
3. Benchmark all five current production pages plus an isolated article specimen. Assess conditional Contact in isolation until approved. Include newly published templates in the production matrix when they exist.
4. Keep publication blocked pending review of unresolved risks, accessibility gaps and release evidence. Passing CI alone cannot authorize release.

## Capabilities

### New Capabilities

- `release-quality` — Verified discovery, performance, accessibility, dependency risk and static release readiness.

### Modified Capabilities

None. Retain the delivery, presentation, publication, landing, portfolio and dependency-assurance contracts.

## Impact

After approval, implementation may touch shared metadata, static discovery files, approved assets, validation tooling, tests and the existing read-only CI job. Review and justify any dependency or lockfile change. No backend, analytics, external font service, new professional claims, deployment permissions or production publication.

See the [technical design](design.md), [acceptance criteria](specs/release-quality/spec.md) and [implementation plan](tasks.md).
