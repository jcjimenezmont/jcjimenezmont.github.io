## Context

The initial npm report grouped multiple advisories and inherited paths into 12 package entries. Preserve this baseline even if the registry report changes.

| Severity | Packages |
| --- | --- |
| Critical | astro |
| High | @astrojs/language-server, css-select, domutils, lodash, sharp, volar-service-yaml, yaml-language-server |
| Moderate | css-what, svgo, yaml |
| Low | esbuild |

## Goals / Non-Goals

Resolve the critical advisory, minimize dependency churn and document every remaining exposure. Keep deployment disabled. No blanket audit fixes or new runtime services.

## Decisions

1. Capture Node, npm, lockfile revision and full and omit-dev audit JSON. Map advisory IDs to resolved versions and dependency chains with npm explain. Classify build, editor, dev server and deployed exposure separately. Include untrusted input paths and platform-specific optional dependencies.
2. Check upstream support and all patched ranges at implementation time. The advisory lists 7.2.8 as the first fixed release. Compare candidate release notes, engines and peer dependencies against Node 24.24.0, strict TypeScript, Tailwind/Vite, lint and formatting plugins. Review compiler changes, reserved src/fetch.ts, routing defaults and static output. Avoid unrelated migrations. Stop for review if a supported fix needs a runtime or architecture change.
3. Isolate framework and checker changes. Test removal of the language server 2.16.0 override with a compatible @astrojs/check replacement for 0.9.4. Require TS2322 on the invalid Astro fixture and success after correction. Retain a pin only with reproduced evidence, risk assessment and a removal trigger.
4. Prefer targeted parent updates. Review transitive changes, Git pins and install hooks. Compare before and after reports by advisory and path. For each unresolved issue record severity, affected component, exposure, evidence, mitigation, owner, review date and proposed disposition. Require explicit acceptance for exceptions. The named critical advisory must be fixed.

## Risks / Trade-offs

A zero-page build alone can miss compiler regressions. Use disposable fixtures, verify static preview, then remove them. If regression checks fail, discard the candidate on the review branch and keep publication disabled.
