## Context

Separate trusted editorial source from public build inputs. See the [portfolio architecture](../../architecture.md).

## Goals / Non-Goals

Schemas and selectors only. Consumers verify their own outputs.

## Decisions

Use Astro local loaders for blog and projects, stable IDs, title, summary, optional tags, required blog dates and validated optional project URLs. Review MDX imports. Default draft to true and expose only explicitly published entries through shared selectors.

## Risks / Trade-offs

Draft filtering cannot protect secrets in public source. Keep private material out of the repository.
