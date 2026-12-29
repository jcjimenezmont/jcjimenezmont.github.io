## Why

Future pages, feeds and route generators need one answer to which entries are public, what identifies them and how they are ordered. A missing publication flag must never expose an entry.

## What Changes

Approved for implementation with featured selection and article update chronology.

- Prefer Markdown and use trusted MDX for component-based content for projects and engineering articles. Infer TypeScript types from validated collection schemas.
- Require a stable public slug independent of filename and title. Reject malformed metadata and collisions before selection, including in drafts.
- Publish only explicit boolean `draft: false`. Treat article dates as editorial metadata, with no scheduled release. Sort articles newest first with slug ties and projects by slug.
- Provide typed, presentation-independent selectors and automated tests for schemas, loader behavior, visibility and ordering. See the [field contract and trade-offs](design.md).

## Capabilities

### New Capabilities

- `publication` — Validated editorial entries and deterministic public selection.

### Modified Capabilities

None.

## Impact

This change touches Astro configuration, content loaders, shared library code and tests. Review the compatible MDX integration and lockfile together. No professional entries, routes, homepage, layout changes, feeds, SVG intake or publication. Keep deployment disabled and retain [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6).
