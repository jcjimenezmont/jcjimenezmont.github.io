## Context

Follow the [portfolio architecture](../../../architecture.md). Configure local collections in `src/content.config.ts` for `src/content/blog/` and `src/content/projects/`. Both accept .md and .mdx. Keep test sources outside both roots except in isolated test builds.

## Goals / Non-Goals

One runtime schema per collection supplies the inferred types. Keep metadata, visibility and order independent of Astro templates. Consumers own rendering, route generation, empty states and verification of generated pages, sitemap and RSS. Do not create placeholder entries to satisfy an empty collection.

## Decisions

### Metadata contract

| Field | Applies to | Validation |
| --- | --- | --- |
| title, summary | Both | Required strings, trimmed and nonempty |
| slug | Both | Required single segment matching `^[a-z0-9]+(-[a-z0-9]+)*$`. Reject invalid values unchanged |
| draft | Both | Optional strict boolean defaulting to true. Reject strings and null |
| featured | Both | Strict boolean defaulting to false. Only published entries may be featured |
| tags | Both | Optional array defaulting to empty. Trim each nonempty string and reject duplicates after trimming |
| publishedAt | Blog | Required quoted YYYY-MM-DD string representing a real calendar date. No timestamps or timezone conversion |
| updatedAt | Blog | Optional calendar date in the same format, on or after publishedAt |
| repositoryUrl, demoUrl | Projects | Independently optional absolute HTTPS URLs with a host and no embedded credentials |

Reject unknown editorial fields to catch typos. Validate drafts as strictly as published entries. Project links must also be manually confirmed public. No component references, presentation variants or layout fields in metadata.

### Identity and selection

Preserve distinct source keys through ingestion, including same-stem .md and .mdx files. Check all source slugs before any keyed operation can overwrite an entry. Report both paths for a duplicate within one collection. The same slug is safe across collections because future route prefixes differ. Expose slug as the public ID. Changing a published slug requires explicit URL migration review. A file move or title edit alone must preserve it.

Derive featured entries from published lists. Keep typed list and lookup functions in `src/lib/`. Filter validated records by strict false before lookup, ordering or limiting. Hidden and absent lookups return the same missing result. Return fresh arrays. Compare canonical dates descending, then ASCII slugs ascending. Projects use ASCII slugs ascending. Never use filesystem order, locale, modification time or the build clock. A future date with draft false is immediately public, so keep unreleased work marked draft. Scheduling would require a separate release policy.

### Trust and verification

Treat MDX, including drafts, as executable build input. Review imports, expressions and dependencies before inclusion. Keep private information out of source. Use the Astro-compatible MDX integration only after peer, lockfile, install-hook and audit review on pinned Node. Prefer the existing toolchain and Node test runner for pure tests. Run temporary isolated Astro builds to exercise real loaders, checking and rendering both formats. Ensure validation runs even when no page consumes the collections.

## Risks / Trade-offs

Explicit slugs require editorial discipline but survive file moves. Strict metadata can block a build on an incomplete draft, so errors must identify source and field without echoing sensitive values. Public selectors cannot hide files in a public repository. No SVG processing or changes to the risk controls in issue #6.
