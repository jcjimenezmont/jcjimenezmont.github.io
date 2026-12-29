# Dependency assessment — 2026-12-28

Baseline a7cde0a, Node 24.24.0, npm 11.21.3. Counts represent affected package entries, including inherited findings. The earlier 12-entry report also applied to the checker chain. The fresh baseline additionally names @astrojs/check itself.

| Audit | Critical | High | Moderate | Low | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Before | 1 | 8 | 3 | 1 | 13 |
| Before, omit dev | 1 | 3 | 2 | 1 | 7 |
| After | 0 | 2 | 3 | 0 | 5 |
| After, omit dev | 0 | 2 | 3 | 0 | 5 |

## Resolved findings and compatibility

- Astro 6.4.8 → 7.5.3 (current stable registry tag at review). [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) affects versions below 7.2.8. The sharp path moved from 0.34.5 to 0.35.6, addressing native image decoding issues including AVIF. Build-time media processing matters even on a static site. Astro's direct template injection, transition, base authorization and Node endpoint advisories also disappeared. No deployed server endpoints or untrusted templates exist here.
- Astro and @tailwindcss/vite 4.3.5 share Vite 8.4.6, replacing 7.3.8. The plugin explicitly accepts Vite 8. The previous esbuild 0.27.7 Windows development-server finding is gone. [Vite 8](https://vite.dev/guide/migration) uses Rolldown and Oxc. No custom bundler configuration, reserved src/fetch.ts, server adapter or existing pages required migration under the [Astro 7 guide](https://docs.astro.build/en/guides/upgrade-to/v7/). Existing Node meets the package engine and TypeScript stays at 5.9.3.
- @astrojs/check → @astrojs/language-server → volar-service-yaml → yaml-language-server previously included lodash 4.17.21 and yaml 2.7.1. The potential template injection, prototype pollution and nested YAML stack exhaustion affected tooling handling workspace inputs. Language server 2.16.16 uses volar-service-yaml 0.0.71 and yaml-language-server 1.23.0 with yaml 2.8.3 and no affected lodash. All six checker-chain entries cleared.
- Trial 0.9.12 without override resolved 2.17.5 and crashed converting the fixture to TSX (convertToTsx unavailable). Keep 0.9.10 with 2.16.16 within its declared range. Retry removal on the next compatible checker update using the AGENTS.md criteria. No peer bypasses. Other direct tool versions stayed fixed. All nonbundled lockfile packages have registry URLs and integrity hashes.

## Temporary residual risk accepted on 2026-12-29

Both final reports flag the same five entries. Astro 7.5.3 (moderate) inherits SVGO 4.1.0 (moderate), which imports css-what 7.0.0 (moderate) directly and via css-select 6.0.0 (high). css-select also imports domutils 3.2.2 (high).

- css-what can mishandle structural delimiters or exhaust the stack on nested selectors. Affected paths include SVG style parsing and serialization.
- domutils can consume excessive CPU or stack on adversarial document trees. The feed-specific advisory also appears in the dependency report, with no feed processing in this project.
- Astro loads SVGO lazily for SVG optimization. The current repository has no production SVG inputs or runtime processing service. Exposure is primarily an availability or content-integrity risk when processing crafted assets during a build. Omit-dev includes Astro as a build dependency. The static output does not ship the Node toolchain.
- SVGO 4.1.0 is the latest checked release and requires css-what ^7 and css-select ^6. css-select 6 requires domutils ^3.2.2. The advisory fixes require css-what >=8.1.0 and domutils >4.0.2. Avoid incompatible overrides and the audit suggestion to downgrade Astro to 5.15.9, which reintroduces the critical issue.
- The repository maintainer explicitly accepted these five entries only under the current static architecture. [Issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) tracks reassessment by **2027-01-04 or before SVG intake or production publication, whichever comes first**.
- Never process untrusted SVG. Review externally sourced visual assets before build inclusion. Maintain least-privilege CI, timeouts and no unnecessary secrets. Production deployment remains disabled.
- The maintainer will monitor compatible upstream releases, reassess exposure, rerun both audits and verify rendering with a compatible patched chain. Obtain renewed review for any remaining exception.

## Local verification

A cold macOS ARM64 npm ci used a fresh home and cache, no inherited credentials and disabled SSH. The lockfile hash stayed identical and npm ls --all passed. npm still reported the optional macOS fsevents hook. Before and after the clean install, the selected checker rejected a null string assignment with TS2322. Corrected fixtures passed lint, format:check, check and build. Static HTML contained layout and component markers and the emitted stylesheet included the 37px utility. Headless Chrome against npm run preview returned HTTP 200 and verified the document title, layout marker, component text and computed 37px size. All temporary source fixtures were removed.

## Audit detail

The following registry advisory references and inherited paths were extracted from the four npm audit JSON reports.

- @astrojs/check (high) — @astrojs/language-server (before-full)

- @astrojs/language-server (high) — volar-service-yaml (before-full)

- astro (critical) — [GHSA-f48w-9m4c-m7f5](https://github.com/advisories/GHSA-f48w-9m4c-m7f5), [GHSA-7pw4-f3q4-r2p2](https://github.com/advisories/GHSA-7pw4-f3q4-r2p2), [GHSA-4g3v-8h47-v7g6](https://github.com/advisories/GHSA-4g3v-8h47-v7g6), [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2), [GHSA-376h-93r7-7g6f](https://github.com/advisories/GHSA-376h-93r7-7g6f), [GHSA-98hj-9722-w3j8](https://github.com/advisories/GHSA-98hj-9722-w3j8), [GHSA-mh32-jxcr-mh9f](https://github.com/advisories/GHSA-mh32-jxcr-mh9f), [GHSA-r3h5-4585-7x3w](https://github.com/advisories/GHSA-r3h5-4585-7x3w), esbuild, sharp, svgo (before-full, before-prod)

- css-select (high) — css-what, domutils (before-full, before-prod, after-full, after-prod)

- css-what (moderate) — [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) (before-full, before-prod, after-full, after-prod)

- domutils (high) — [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) (before-full, before-prod, after-full, after-prod)

- esbuild (low) — [GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr) (before-full, before-prod)

- lodash (high) — [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) (before-full)

- sharp (high) — [GHSA-f88m-g3jw-g9cj](https://github.com/advisories/GHSA-f88m-g3jw-g9cj), [GHSA-rgj7-g3m4-5g8c](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c), [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) (before-full, before-prod)

- svgo (moderate) — css-select, css-what (before-full, before-prod, after-full, after-prod)

- volar-service-yaml (high) — yaml-language-server (before-full)

- yaml (moderate) — [GHSA-48c2-rrv3-qjmp](https://github.com/advisories/GHSA-48c2-rrv3-qjmp) (before-full)

- yaml-language-server (high) — lodash, yaml (before-full)

- astro (moderate) — svgo (after-full, after-prod)

## Closure verification — 2026-12-29

On 36afc1b, [Ubuntu Portfolio CI](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52542619359) passed on a fresh runner using .nvmrc, disabled package caching, no persisted checkout credentials and no install secrets. npm ci passed and git diff --exit-code confirmed an unchanged package-lock.json. Lint, formatting, Astro check and static build passed on Ubuntu and locally without fixtures. Local Astro reported zero diagnostics and built zero pages as expected. Strict validation of remediate-dependencies passed.
