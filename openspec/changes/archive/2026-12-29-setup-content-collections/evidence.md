# Content collections implementation report — 2026-12-29

## Contract

The [authoring guide](../../../../docs/content.md) documents the [schemas](../../../../src/lib/schemas.ts) and [selector API](../../../../src/lib/content.ts). Both collections require title, summary and a unique public slug. Draft defaults to true, featured to false and tags to an empty list. Articles require publishedAt and accept updatedAt on or after publication. Projects accept independent HTTPS repositoryUrl and demoUrl fields. Unknown keys fail validation.

Use articles or projects with published(), featured() and bySlug(slug). Only explicit draft false passes. The public ID is data.slug. A relative filename including extension serves only as Astro's storage key so colliding inputs remain visible during validation. No presentation code depends on this change.

## Dependency and risk review

The only added lockfile package is the official @astrojs/mdx 8.2.1 integration for compiling reviewed component-based MDX. Markdown remains the default. Its Astro peer range ^7.5.0 and Node minimum 22.23.4 accommodate Astro 7.5.3 and pinned Node 24.24.0. No new install hook. The existing optional fsevents 2.3.3 warning remains. No blanket approval. npm ci preserved the lockfile checksum and npm ls --all passed. Astro supplies Zod and Node supplies the test runner.

| npm audit scope | Before | After clean install |
| --- | --- | --- |
| Full | 2 high, 3 moderate | 2 high, 4 moderate |
| Omit dev | 2 high, 3 moderate | 2 high, 4 moderate |

Both reports retain the same nine advisory URLs and zero critical entries. The additional moderate package entry is inherited through @astrojs/mdx → astro → svgo → css-what or css-select → domutils. npm reports no direct MDX advisory. No forced downgrade applied. On 2026-12-29 the maintainer extended issue #6 to the sixth affected entry. Fresh full and omit-dev audits matched all nine pre-integration advisory IDs. npm ls confirmed the same deduplicated Astro and SVGO chain. With trusted MDX only, no SVG inputs and no runtime processing, the inherited attribution does not materially change SVG exposure. All original controls and deadlines remain in force.

Keep [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) open. Reassess by 2027-01-04 or before SVG intake or production publication, whichever comes first. No SVG assets, external visual inputs, untrusted MDX, additional secrets or CI privilege changes. Deployment remains disabled.

## Verification

- Node 24.24.0 passed lint, format:check, Astro check with zero diagnostics, test:content (six tests) and static build. Strict validation passed for setup-content-collections and all eight OpenSpec items.
- Unit coverage includes both schemas, omitted and invalid values, unknown fields, tags, dates and chronology, URLs, draft and featured flags, hidden lookups, empty lists, date ties, future dates, input order and immutability.
- Temporary Astro builds without routes rejected a missing date, earlier update, invalid link, duplicate drafts and same-stem Markdown/MDX slug collision. Both paths were checked for the cross-format collision.
- Isolated type checking and rendering verified public Markdown and trusted component MDX in each collection, hidden exclusion, shared slugs across collections and stable lookup after renaming an article and a project. No temporary workspace remained.
- Production source contains no entries or pages. The glob loader reports expected empty collections. The clean build produced zero pages and only the existing fonts, licenses and placeholder in dist.
- The existing read-only Portfolio CI job runs npm run test:content after Astro check and before build. The PR tracks hosted results for the current revision.

## Closure verification

The isolated Astro test now calls both articles.bySlug and projects.bySlug for featured MDX drafts with explicit true, featured Markdown drafts with the flag omitted, and missing slugs. Each returned undefined. Both published formats remained retrievable before and after source renames. Clean install, unchanged lockfile, lint, formatting, Astro check, six automated tests, zero-page build and strict validation passed.
