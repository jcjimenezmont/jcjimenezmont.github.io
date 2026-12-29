# Final implementation record · 2026-12-29

Measured artwork candidate **0389e69db9637902d208d40497b8134f2dcb9c2b**. Main baseline 6727721c54f6afa9f32de2b2bcf2dd69978530b1. Production manifest SHA-256 **0bd550f277fa7285732bd10a6372ae20eb6aa898f97f4167efbfdf713a960131**. The crawl and measurement hashes match. Independently recomputed all file hashes and the sorted manifest digest. Evidence follow-up is outside dist. Revalidate any new release candidate following the [runbook](../../../../docs/quality.md).

## Gates and boundaries

- Node 24.24.0, npm 11.21.3. Clean npm ci, unchanged lock, npm ls --all, lint, formatting, Astro check (zero diagnostics), seven content tests, production build, homepage guard and npm run quality passed. Strict change and repository OpenSpec validation passed (8/8).
- Protection baseline requires Portfolio CI (app 15368), enforcement for everyone. Kept name, triggers, 15-minute timeout, pinned actions and read-only job. Manual Pages workflow remains a dry run. No deployment grants. Remote result belongs to the exact PR head in Checks.
- Independently compared the generated route set with frontmatter and publication rules. HTML links, fragments, asset references, social metadata, XML, RSS and robots verified. Public pages are /, /about/, /projects/, /projects/clearwallet/ and /blog/. RSS 2.0 currently has zero items. Article dates convert to midnight UTC. Test builds exercise more than three entries, ordering, escaping, filename changes, implicit and explicit drafts, withdrawal, deletion and Contact toggling. Negative assertions cover missing, duplicate, stale and private output.
- Reviewed 18-file manifest (187,785 bytes), public copy, inline scripts, CSS, approved PNGs, local fonts and licenses, discovery files and empty .gitkeep. No reports, source maps, SVG, credentials, private contact or financial records, fixture markers, drafts or unexpected routes found. Scanning is a guardrail and requires human review for every release.
- [Accessibility matrix and owner checklist](evidence/accessibility.md) and [dependency reassessment](evidence/security.md) document outstanding decisions. No automatic risk extension. No publication authorization.

## Cold mobile results

[Environment, file manifests and metrics](evidence/final-mobile/summary.json) · [21 raw gzipped Lighthouse JSON reports](evidence/final-mobile/). Three sequential fresh profiles per page, no retries, invalid results or warnings. Threshold 90 per independent median. Timings below are medians in milliseconds, CLS unitless. All seven medians match the [pre-artwork baseline](evidence/lighthouse/summary.json). Both sets of raw reports are retained.

| Build | Page | Scores | Median | LCP | CLS | TBT | FCP | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Production | / | 100, 100, 100 | 100 | 900.0 | 0 | 0 | 900.0 | 900.0 |
| Production | /about/ | 100, 100, 100 | 100 | 900.0 | 0.0006 | 0 | 900.0 | 900.0 |
| Production | /projects/ | 100, 100, 100 | 100 | 900.0 | 0.0013 | 0 | 900.0 | 900.0 |
| Production | /projects/clearwallet/ | 100, 100, 100 | 100 | 900.0 | 0.0164 | 0 | 900.0 | 900.0 |
| Production | /blog/ | 100, 100, 100 | 100 | 900.0 | 0.0017 | 0 | 900.0 | 900.0 |
| Fixture | /blog/reading-test/ | 100, 100, 100 | 100 | 750.0 | 0 | 0 | 750.0 | 750.0 |
| Fixture | /contact/ | 100, 100, 100 | 100 | 750.0 | 0.0009 | 0 | 750.0 | 750.0 |

Each production route shares one render-blocking CSS file (15,874 bytes, 4,539 gzip) and two local variable WOFF2 fonts with swap (Geist 29,836 and JetBrains Mono 39,540 bytes). Already compressed fonts gain nothing from gzip. Keep the two used families without speculative preloads. No external resource origins, framework bundles or separate JS requests. Inline theme and navigation scripts total 932 bytes (478 gzip) per page, 1,339 (659 gzip) on the case study including overflow handling. These are included in HTML sizes. The scripts support first paint and accessibility. No measured blocking time. Chrome loaded the 32px favicon successfully. All measured requests were local and successful. The social card is metadata and adds no image request to initial rendering.

## Approved artwork

The owner approved all four raster assets unchanged. The production files match the [approved originals](proposed-assets/) byte for byte. The regression gate checks their exact SHA-256 values, sizes in pixels, served MIME types, favicon declarations and metadata on every route.

- The 16, 32 and 64px icons weigh 244, 376 and 677 bytes. Each shows three separated mint diagonals on a dark background at native size.
- The 1200 × 630 RGB PNG weighs 58,465 bytes. Non-background pixels span x=69–1110 and y=76–523 inclusive. Centered 1.91:1, 2:1 and 16:9 crops preserve the artwork. Square cropping would cut the headline. Use wide cards.
- Open Graph and Twitter large-image cards use https://jcjimenezmont.github.io/social.png with alt text “José Carlos Jiménez. Site Reliability Engineer. Engineering reliability.” No SVG or remote resources were added.

## Release prerequisites

Implementation closure authorizes no release. Complete the [owner checklist](evidence/accessibility.md#owner-checklist-before-the-release-decision), address confirmed defects and record any remaining limitations. Resolve or explicitly disposition [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) by 2027-01-04 or before SVG intake or publication, whichever comes first. Existing restrictions continue without renewal. Obtain separate activation approval and follow the runbook to revalidate the exact release revision and promote the verified artifact. The archived review reports are historical evidence only.
