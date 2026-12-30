## Context

The public collection starts empty. Existing selectors order entries by date and resolve explicit slugs.

## Goals / Non-Goals

Preserve approved copy, link the first ClearWallet mention and verify discovery. Exclude new product details and deployment.

## Decisions

Use Markdown with a quoted editorial date and let the layout own the H1. Use production inventory for performance tests so the actual detail page is measured alongside isolated coverage.

## Risks / Trade-offs

The long title needs narrow viewport checks. Additional Lighthouse runs increase validation time. Revert the increment to restore the previous collection.
