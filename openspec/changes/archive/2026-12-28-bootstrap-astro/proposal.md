## Why

Establish a reproducible static build in the independent portfolio repository.

## What Changes

- Confirm the approved target checkout and select compatible Astro 6 and Node 24 patch versions.
- Configure .nvmrc, engines, npm dependencies and lockfile. Include only required build and quality tooling.
- Create the basic directories, strict config, site origin, Tailwind plugin and CSS entry.
- Configure Astro-aware ESLint and Prettier and all five scripts. Verify formatting writes and detects drift.
- Run clean-install and fixture scenarios, remove the fixture and repeat lint, format:check, check and build.

## Capabilities

### New Capabilities

- `site-foundation` — Establish a reproducible static build in the independent portfolio repository.

### Modified Capabilities

None.

## Impact

Only tooling, configuration, lockfile and directory structure. Defer automation, theme, content, routes, metadata and audits.
