## Context

Follow the [architecture](../../../architecture.md), [publication contract](../../../specs/publication/spec.md), [delivery safeguards](../../../specs/delivery/spec.md) and [CI guidance](../../../../docs/ci.md). The current static site has five pages and no public articles or Contact route. Quality checks must track changes in the public route set without exposing drafts.

## Goals / Non-Goals

Validate one clean production artifact per revision, served locally. Keep test builds, audit files and reports outside dist. Preserve the editorial design, root base, local fonts and reading without scripts. No publication, Pages configuration changes, live submissions to search engines, external preview services or branch-protection changes.

## Decisions

### 1. Discovery contract

Build an expected inventory from the implemented static routes, approved Contact state and published project and article selectors. Independently enumerate generated HTML and compare both sets. Fail on missing or unexpected pages. Use this same public boundary for metadata, navigation and discovery. Do not publish a file merely because it was found in the output directory.

| Surface | Proposed behavior |
| --- | --- |
| HTML | Exactly one meaningful title, unique description and absolute self-canonical per page. Resolve normalized root-relative paths against Astro.site at https://jcjimenezmont.github.io/. Preserve trailing slashes and remove index.html, queries and fragments. Never use a preview origin. |
| Editorial source | Keep static page descriptions in approved data. Use entry title and summary for details, with section context to distinguish collisions. Fail duplicate or blank metadata. Never generate claims from private material. |
| Social | Emit og:title, og:description, og:url, og:type and site name. Use article type for engineering articles, website otherwise. Include twitter:card, title and description. For approved imagery, include absolute image URLs and meaningful alt text for both systems. Use a summary card until artwork is approved. Check article dates against source. |
| Icons and previews | Review PNG favicon sizes, optional ICO and a 1200 × 630 PNG share image. Check legibility, contrast, safe cropping, file weight, rights and privacy. No unapproved assets, SVG, remote image requests or references to absent files. |
| /sitemap.xml | Emit each eligible canonical HTML URL once. Exclude feeds, assets, test data, hidden entries and nonexistent routes. Use lastmod only with a verified date. |
| /robots.txt | For a future public build, allow public crawling and include the absolute sitemap location. Do not enumerate private paths. Exclude sensitive material at source and build time. |
| /rss.xml | Provide RSS 2.0 channel metadata and an HTML alternate feed link. Use articles.published() without the homepage limit. Emit stable canonical GUIDs and links, escaped titles and summaries and publication dates with a documented UTC conversion. No project items. An empty channel has zero items. |

Parse HTML and XML structurally. Check declared canonical origins, internal hrefs, fragments, asset references, MIME expectations and discovery file membership. Test escaped text, duplicate titles, moved sources, deleted entries, draft transitions, missing draft flags and disabled Contact. Keep the fixture root separate. Never include a test URL in production discovery output.

### 2. Performance and asset review

Benchmark the same production bytes used in the crawl. Cover /, /about/, /projects/, /projects/clearwallet/ and /blog/ now. Add representative published article and Contact pages when available. Run isolated article and enabled Contact templates separately, label their results and require the same threshold. Discovery validation still covers every generated page.

Before measuring, commit exact compatible Lighthouse and Chrome builds, browser checksum, Node patch from .nvmrc, npm version, dependency lock, runner image and architecture, browser flags, locale, time zone and settings. Pin controllable runner inputs and record host image revision, CPU and memory. Record changes between baselines. Use a dedicated loopback static server and fixed port. No development server, extensions, unrelated concurrent benchmarks or network-dependent page resources.

Proposed mobile baseline is 390 × 844 CSS pixels, DPR 3, mobile emulation, simulated throttling at 150ms RTT, 1638.4 Kbps throughput and 4× CPU slowdown. Record effective settings and Lighthouse configuration in every report. Run three sequential navigations per page, each in a fresh browser process and profile with empty cache, storage and service workers. Use a new profile for the first run too.

For each page, sort the three unrounded performance scores multiplied by 100. The middle score must be at least 90. Retain all three raw reports and record the median, LCP, CLS, TBT, FCP and Speed Index. Never pool pages or discard the slowest run. An incomplete set cannot pass. Record infrastructure failures and repeat the entire affected triplet after correcting the cause.

Inventory raw and compressed bytes for JavaScript, CSS, fonts, icons, imagery and other assets per route and site-wide. Review unused resources, font loading and layout shifts, blocking requests, caching assumptions, duplicated bundles and unexpected origins. Compare against the initial measured baseline. Prefer existing tooling and isolate audit-only dependencies from the browser bundle.

### 3. Accessibility assessment

Run pinned automated accessibility checks on every generated page in both themes and on isolated article and Contact states. Include expanded navigation, keyboard focus and wide content. Triage every finding, fix confirmed violations and document any false positives with evidence. Automation alone cannot establish WCAG conformance.

Maintain a WCAG 2.2 A/AA matrix with criterion, page or interaction, method, result, evidence, owner and next step. Distinguish passed, failed, not applicable with rationale, and unverified. Cover semantics, headings, names, landmarks, meaningful link text, text alternatives, focus order and visibility, target size, keyboard escape, accessible authentication applicability, motion, color and zoom. Measure normal text at 4.5:1 minimum and large text and relevant controls at 3:1. Preserve 44px mobile control targets.

Exercise keyboard-only navigation, skip links, menus, theme persistence and fallback, local code and table scrolling, reflow at 320px, 200% zoom, text spacing, reduced motion and disabled scripts. Check 390px, 768px and 1440px layouts. Record browser and OS versions. Test with an actual screen reader, preferably VoiceOver with Safari or NVDA with Firefox, including headings, menu state, link names, reading order and table navigation. Test native Safari and a physical touch device where available. Mark unavailable checks unverified with an assigned follow-up. Emulated touch and WebKit do not substitute for those checks. No unsupported AA claim.

### 4. Security and publication decision

Capture fresh npm audit --json and npm audit --omit=dev --json reports with timestamp, commit, lockfile digest, Node and npm versions. Verify report completeness. Compare package versions, paths and advisory IDs with [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6). Its prior baseline is six affected entries including inherited MDX attribution, two high and four moderate, across nine advisories. This is historical evidence only.

Reassess by **2027-01-04 or before SVG intake or production publication, whichever comes first**. Do not defer this deadline for proposal approval. Review trusted build inputs, reachability, build-time versus deployed exposure, upstream patched ranges, peer and engine compatibility, install hooks and lockfile changes. No untrusted SVG or MDX, forced audit fixes, incompatible overrides or unnecessary secrets. Retain least privilege and review external assets before inclusion.

Validate compatible fixes with a pinned clean install, dependency tree, regression tests, both audits, rendering and all gates. For each unresolved issue provide severity, affected path, exposure, mitigation, owner, review date and expiry. Obtain explicit owner disposition before publication. No automatic extension of temporary acceptance.

### 5. Artifact review and future operations

Run the existing clean install and all Portfolio CI checks first. Add deterministic checks to the same required job after approval. Keep the check name, triggers, timeouts, branch protection and read-only permissions. Pin external actions to reviewed commit SHAs. Keep reports separate from the deployable artifact and redact sensitive findings.

Inspect the full file manifest and generated HTML, XML, scripts, styles, source maps and public assets. Check for credentials, private contact or financial data, stale outputs, draft markers, fixture content and unexpected files. Pair automated scans with manual review. A suspected leak stops release and must not be copied into public logs.

Prepare a runbook only. Document the candidate commit and artifact digest, quality evidence, owner approval, known-good revision, access controls and rollback triggers. A separate owner-authorized change would gate deployment from protected main, use the exact checked artifact, serialize releases and grant Pages and OIDC permissions only to the protected deployment job. No deployment privilege on pull requests. After future activation verify the root, direct loads, discovery endpoints and assets. On regression stop promotion, restore the last verified artifact through the protected process or revalidate its source revision, then repeat smoke checks and record the outcome. Define an unpublish procedure for a first release with no known-good artifact.
