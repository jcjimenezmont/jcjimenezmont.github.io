## Context

Verify discoverability, accessibility and performance before release. See the [portfolio architecture](../../architecture.md).

## Goals / Non-Goals

Site-wide verification and metadata. Extend existing CI gates.

## Decisions

Resolve canonical URLs against the root site. Generate sitemap and blog RSS from public data. Use a pinned audit toolchain and production preview with temporary neutral article fixtures when needed. Keep audit dependencies out of browser bundles.

## Risks / Trade-offs

Performance scores vary by environment. Compare runs only under recorded identical settings.
