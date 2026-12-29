## Context

Give engineering writing a consistent accessible reading environment. See the [portfolio architecture](../../../architecture.md).

## Goals / Non-Goals

Reusable layouts and components only.

## Decisions

Use shared Tailwind tokens, self-hosted Geist and JetBrains Mono with system fallbacks, a roughly 68-character prose column, restrained monospace accents and reduced motion. Apply saved choice before paint with safe storage access. Use CSS system preference when unset, dark fallback and a script-enhanced labeled selector.

## Risks / Trade-offs

Late theme changes can cause flashing. Verify first paint separately from final state.

## Implementation boundaries

Define semantic tokens for surfaces, text, links, focus, spacing and type in src/styles/. Use them in src/layouts/ and src/components/. Keep links distinguishable without color alone. Wrap long text and isolate horizontal scrolling to wide code blocks. Use semantic HTML and native keyboard behavior.

Use CSS for the default and system themes. A minimal inline head script reads only valid light or dark values before paint. With scripts disabled, ignore storage. Reveal a labeled native select only after binding its handler. System clears the override and restores live CSS preference tracking. This replaces the original binary switch to make the third preference directly accessible. A failed write keeps the choice for the current document. System changes affect only readers without an explicit choice.

Capture cold-load filmstrips from local production preview using a fresh browser context per case, seeding storage before navigation where needed. Compare the first visible background and text to the expected theme and final frame. Record browser, viewport, case and result. Use neutral fixture text and local fragment targets only.
