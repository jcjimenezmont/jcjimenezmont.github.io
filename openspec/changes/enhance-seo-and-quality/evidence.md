# Review record · 2026-12-29

Implementation candidate **7044875cf187f65479416d1a1e3f990911bb7b16**. Main baseline 6727721c54f6afa9f32de2b2bcf2dd69978530b1. Production manifest SHA-256 **f257b8452d98f7e4289ccf8560820528029ee83e2e2772388f5bf70833c352f3**. The clean rebuild and measured artifact match. Evidence follow-up is outside dist. Revalidate any new release candidate following the [runbook](../../../docs/quality.md).

## Gates and boundaries

- Node 24.24.0, npm 11.21.3. Clean npm ci, unchanged lock, npm ls --all, lint, formatting, Astro check (zero diagnostics), seven content tests, production build, homepage guard and npm run quality passed. Strict change and repository OpenSpec validation passed (8/8).
- Protection baseline requires Portfolio CI (app 15368), enforcement for everyone. Kept name, triggers, 15-minute timeout, pinned actions and read-only job. Manual Pages workflow remains a dry run. No deployment grants. Remote result belongs to the exact PR head in Checks.
- Independently compared the generated route set with frontmatter and publication rules. HTML links, fragments, asset references, social metadata, XML, RSS and robots verified. Public pages are /, /about/, /projects/, /projects/clearwallet/ and /blog/. RSS 2.0 currently has zero items. Article dates convert to midnight UTC. Test builds exercise more than three entries, ordering, escaping, filename changes, implicit and explicit drafts, withdrawal, deletion and Contact toggling. Negative assertions cover missing, duplicate, stale and private output.
- Reviewed 14-file manifest (124,223 bytes), public copy, inline scripts, CSS, local fonts and licenses, discovery files and empty .gitkeep. No reports, source maps, SVG, credentials, private contact or financial records, fixture markers, drafts or unexpected routes found. Scanning is a guardrail and requires human review for every release.
- [Accessibility matrix and owner checklist](evidence/accessibility.md) and [dependency reassessment](evidence/security.md) document outstanding decisions. No automatic risk extension. No publication authorization.

## Cold mobile results

[Environment, file manifests and metrics](evidence/lighthouse/summary.json) · [21 raw gzipped Lighthouse JSON reports](evidence/lighthouse/). Three sequential fresh profiles per page, no retries, invalid results or warnings. Threshold 90 per independent median. Timings below are medians in milliseconds, CLS unitless. This is the initial local baseline.

| Build | Page | Scores | Median | LCP | CLS | TBT | FCP | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Production | / | 100, 100, 100 | 100 | 900 | 0 | 0 | 900 | 900 |
| Production | /about/ | 100, 100, 100 | 100 | 900 | .0006 | 0 | 900 | 900 |
| Production | /projects/ | 100, 100, 100 | 100 | 900 | .0013 | 0 | 900 | 900 |
| Production | /projects/clearwallet/ | 100, 100, 100 | 100 | 900 | .0164 | 0 | 900 | 900 |
| Production | /blog/ | 100, 100, 100 | 100 | 900 | .0017 | 0 | 900 | 900 |
| Fixture | /blog/reading-test/ | 100, 100, 100 | 100 | 750 | 0 | 0 | 750 | 750 |
| Fixture | /contact/ | 100, 100, 100 | 100 | 750 | .0009 | 0 | 750 | 750 |

Each production route shares one render-blocking CSS file (15,874 bytes, 4,539 gzip) and two local variable WOFF2 fonts with swap (Geist 29,836 and JetBrains Mono 39,540 bytes). Already compressed fonts gain nothing from gzip. Keep the two used families without speculative preloads. No external resource origins, framework bundles or separate JS requests. Inline theme and navigation scripts total 932 bytes (478 gzip) per page, 1,339 (659 gzip) on the case study including overflow handling. These are included in HTML sizes. The scripts support first paint and accessibility. No measured blocking time. No production imagery yet. Chrome's implicit favicon.ico probe returned 404 pending approval. No markup references a missing icon.

## Artwork decision

Review the [16](proposed-assets/favicon-16.png), [32](proposed-assets/favicon-32.png) and [64](proposed-assets/favicon-64.png) pixel raster marks and [1200 × 630 PNG](proposed-assets/social.png). Locally rendered from the existing three diagonals, grid planes, approved text and licensed local fonts. No external imagery or private details. Dark field and mint mark retain separation at 16px. Sizes are 244, 376, 677 and 58,465 bytes respectively. Use the full wide composition to preserve the headline. Review platform crops before enabling. Proposed alt text is “José Carlos Jiménez, Site Reliability Engineer. Engineering reliability.” No ICO needed for the proposed PNG links. All artwork remains outside public output pending explicit approval. Keep summary cards until approval, then validate absolute image links, alt text, dimensions, weight and the changed artifact.
