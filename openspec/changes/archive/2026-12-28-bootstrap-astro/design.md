## Context

Establish a reproducible static build in the independent portfolio repository. See the [portfolio architecture](../../architecture.md).

## Goals / Non-Goals

Only tooling, configuration, lockfile and directory structure. Defer automation, theme, content, routes, metadata and audits.

## Decisions

Use Astro 6 in static mode with site set to https://jcjimenezmont.github.io/ and no base override. Extend astro/tsconfigs/strict. Integrate Tailwind through @tailwindcss/vite and import Tailwind in src/styles/global.css. Start with src/pages/, src/components/, src/layouts/, src/styles/ and public/. Use a disposable local compile fixture to exercise styles without shipping a homepage.

## Risks / Trade-offs

Version drift can break installations. Check the pinned runtime and lockfile together on upgrades.
