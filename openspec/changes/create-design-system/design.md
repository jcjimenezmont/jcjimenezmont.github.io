## Context

Give engineering writing a consistent accessible reading environment. See the [portfolio architecture](../../architecture.md).

## Goals / Non-Goals

Reusable layouts and components only.

## Decisions

Use shared Tailwind tokens, system typography, a roughly 68-character prose column, restrained monospace accents and reduced motion. Apply saved choice before paint with safe storage access. Use CSS system preference when unset, dark fallback and a script-enhanced labeled switch.

## Risks / Trade-offs

Late theme changes can cause flashing. Verify first paint separately from final state.
