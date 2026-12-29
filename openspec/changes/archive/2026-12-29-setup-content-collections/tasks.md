## 1. After approval

- [x] 1.1 Review compatible MDX integration, dependency and hook changes, both audits and clean install with pinned Node. Retain issue #6 controls.
- [x] 1.2 Define strict shared and collection-specific schemas, infer types, configure local loaders and check slugs before collisions can overwrite records.
- [x] 1.3 Add typed public and featured lists and lookups with shared filtering, stable IDs and deterministic ordering independent of templates.

## 2. Automated acceptance evidence

- [x] 2.1 Test required fields, whitespace, unknown keys, tags, boolean defaults, date boundaries, update chronology and URL protocols and credentials. Assert useful errors.
- [x] 2.2 Test slug syntax, duplicate drafts and public entries across formats, same-stem sources, cross-collection reuse and moves preserving public IDs.
- [x] 2.3 Test featured filtering, hidden and missing lookups, empty collections, future dates, shuffled inputs, date ties and input immutability.
- [x] 2.4 Exercise both formats in both collections with isolated neutral fixtures. Verify invalid builds fail without consuming routes, then verify valid rendering and cleanup.
- [x] 2.5 Wire tests into local and read-only CI checks. Record clean gates, strict OpenSpec results and fixture-free output before task completion.

See [implementation and test evidence](evidence.md).

- [x] 2.6 Verify both public lookup methods against explicit and implicit drafts and confirm the inherited attribution and acceptance in issue #6.
