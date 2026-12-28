## Context

Make public work, writing and contact information directly accessible. See the [portfolio architecture](../../architecture.md).

## Goals / Non-Goals

Section pages, navigation and detail routes.

## Decisions

Add /about/, /projects/, /blog/ and /contact/ with shared navigation. Generate project and post paths from public IDs only. Use confirmed biography and public contact links or concise English empty states.

## Risks / Trade-offs

Stale generated files can expose removed entries. Validate from clean output.
