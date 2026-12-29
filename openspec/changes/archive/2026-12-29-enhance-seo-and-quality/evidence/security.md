# Dependency reassessment · 2026-12-29

[Issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) remains open. **Owner disposition required. Publication withheld.** No new acceptance period has been granted. Original cutoff remains 2027-01-04 or before SVG intake or production publication, whichever occurs first.

## Reproduction and comparison

At 19:43 UTC the pre-change audits on 8f3eb85 used lock SHA-256 d169b69c71368fbb42bcadac9ff1d107c98a7d2f62ab51fc9aaf56520002d17e. After the tool change at 19:47 UTC, npm ci and npm ls --all succeeded on Node 24.24.0 and npm 11.21.3. The audited dependency files were committed in 7044875cf187f65479416d1a1e3f990911bb7b16, lock SHA-256 a519ce412b91cd69c5f7bc6aae81ab1cd37dcf235700e04f43a47c0d98b90ed3. See [npm audit --json](audit-full.json) and [npm audit --omit=dev --json](audit-production.json). Both report six affected entries, two high, four moderate and zero critical. The vulnerability objects match the pre-change reports including paths, ranges and all nine underlying advisories. These are findings, not a clean audit.

| Entry | Severity | Attribution |
| --- | --- | --- |
| @astrojs/mdx 8.2.1 | Moderate | Astro peer |
| astro 7.5.3 | Moderate | svgo |
| svgo 4.1.0 | Moderate | css-what and css-select |
| css-select 6.0.0 | High | css-what and domutils |
| css-what 7.0.0 | Moderate | GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff |
| domutils 3.2.2 | High | GHSA-42h4-gpjh-8xhf, GHSA-qx47-vpjg-465w, GHSA-f3vc-4w2g-4762, GHSA-5pwf-qwq7-cwxj, GHSA-pvqx-4ghw-x6gp, GHSA-67qx-9g9r-35qr |

Registry review found Astro 7.5.4 still uses svgo ^4.1.0. Current svgo 4.1.0 requires css-what ^7 and css-select ^6. The latter uses domutils ^3.2.2. css-what 8.1.0, domutils 4.1.2 and css-select 7 are outside the respective ranges. No compatible path clearing these findings identified. No forced fixes or new overrides. Keep the existing checker and language-server pairing.

## Decisions for the owner

- **Build** — The production dependency graph includes the affected parsers via Astro. Malformed input could exhaust CPU or stack space. Selector reserialization can also change CSS scope in affected consumers. No SVG input was found. Restrict CI to reviewed inputs, read-only contents and no deployment secrets. Treat MDX as executable code. A contributor can change a build, so review changes before trusting an artifact.
- **Deployed artifact** — Static HTML, XML, CSS, local fonts and inline UI scripts contain no server runtime or parser package. Feed generation escapes text and does not parse untrusted feeds. The npm production count describes the build dependency tree. Verify the artifact again at activation.
- **Future intake** — Untrusted SVG, third-party visual assets or different transforms could open a path into the affected parsers. Keep SVG blocked, review external assets and prohibit untrusted MDX. The four approved PNGs match reviewed hashes. No SVG was added.
- **Proposed disposition for all six** — Keep publication blocked pending the owner's explicit remediation or bounded acceptance decision. Monitor Astro, MDX and SVGO releases, revisit at the earliest cutoff above, and escalate if no compatible fix exists. Validate any fix with clean install, tree, both audits, rendering and all regression gates.

Dev-only additions are exact pins. Playwright Core 1.66.1 (Apache-2.0) pins the browser revision, axe-core 4.14.1 (MPL-2.0) runs in the test page, Lighthouse 13.9.1 (Apache-2.0) measures performance, and yaml 2.9.1 (ISC, already transitive) reads frontmatter independently of generated routes. None ship to browsers. Reviewed lock changes and install scripts. Only the existing optional macOS fsevents 2.3.3 hook was flagged. No blanket approvals.

## Final candidate check

At 20:06:24 UTC on 2026-12-29 both audits were repeated for 0389e69db9637902d208d40497b8134f2dcb9c2b. Each report was byte-identical to its retained JSON above (SHA-256 fc1748d507243d0fd1737bc7ff6a953f1a9ffbeeb0e3ba3d8641a28aaf72f83f). The lockfile and dependency paths are unchanged. Issue #6 remains open with the original cutoff and controls. Release approval is outstanding.
