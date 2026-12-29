## 1. Inventory and select a candidate

- [x] 1.1 Record the baseline revision, npm and Node versions, both audit reports and dependency paths. Reconcile all 12 entries and new findings.
- [x] 1.2 Verify upstream support, advisory ranges and Astro 7 migration requirements. Record the chosen exact version and compatibility matrix.

## 2. Targeted remediation after approval

- [x] 2.1 Update only affected packages and necessary peers. Inspect lockfile changes and align repository conventions with the selected release.
- [x] 2.2 Trial checker upgrade and override removal in isolation. Record evidence for retaining or removing the pin.

## 3. Verification

- [x] 3.1 Verify cold credential-free npm ci and unchanged lockfile locally and on Ubuntu.
- [x] 3.2 Exercise the invalid and corrected Astro fixture, preview and Tailwind rendering. Remove fixtures and rerun lint, format:check, check and build.
- [x] 3.3 Repeat both audits, confirm the critical fix, document residual risks and obtain review for exceptions.
- [x] 3.4 Run strict OpenSpec validation and report regression results before closure.

See [audit and fixture evidence](evidence.md). Hosted validation and residual risk acceptance are tracked on the remediation PR.
