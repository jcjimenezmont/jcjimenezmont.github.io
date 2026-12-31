# v1.0.0 release readiness · 30 December 2026

> Historical checkpoint. See [final production acceptance and owner handover](acceptance.md) for the superseding decision and results.

**Hold for owner review.** See [implementation evidence and blockers](implementation.md) and [deferred Tailwind investigation](../../tailwind-source-review.md). Feature and manual acceptance are complete for the reviewed candidate. No final activation revision, protected promotion proof, production risk decision, live smoke pass or release authorization exists. The historical Jekyll site is still live at the portfolio origin, deployment 8908298186 from 29c564f87bc30c083d3137d5e7226fdfd89426de on 28 December. Its HTTP response cannot establish portfolio readiness.

## Failed deployment and packaging remediation

[Incident 52819905745](incident-52819905745.md) supersedes the earlier candidate status. The historical homepage remains in service. No-Go until the packaging fix passes protected main checks and a separately authorized fresh run verifies its own immutable ID, ZIP, TAR and unchanged site manifest. The earlier authorization is spent. Issue #6 and the original 4 January 2027 at 00:00 Madrid limit remain unchanged. Preserve manual evidence only for identical content and fixture bytes.

## Option A checkpoint · 30 December 2026

The owner chose the existing pinned official Pages action. [Acceptance criteria](specs/delivery/spec.md) require exact preflight ID verification and explicitly retain residual name-resolution risk. [Authorization procedure](implementation.md) requires distinct owner decisions on deployment, issue #6, name resolution and continued serving. All are pending. The initial candidate below remains the content baseline. The locked protected revision b233c000d3762edfcef12e9722f1dd75285df81c passed [Portfolio CI](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52772525333). A new protected revision, CI and fresh run-specific proof are required after this PR. No earlier artifact is authorized.

Issue #6 remains open. Both repeated audits matched the nine findings below by canonical vulnerability-object SHA-256 8261e9e56bb7ad39e675a5a7f84bdf23937e71d1f55410d5fb80178a67c41459. Registry review still finds Astro 7.5.5 using SVGO ^4.1.0, css-select 6.0.0 requiring css-what ^7 and domutils ^3.2.2, and no compatible fixed chain. No production acceptance or extension.

## Reviewed candidate

| Evidence | Value |
| --- | --- |
| Protected main and [Portfolio CI](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52707199802) success | b632a53cbf47a1a186982f9ce893474fbd4c8a07 |
| Lock SHA-256 | a519ce412b91cd69c5f7bc6aae81ab1cd37dcf235700e04f43a47c0d98b90ed3 |
| Website manifest SHA-256, 19 files including .gitkeep, 204,400 bytes | 29291de25d677811e0eaa1fabb5895401ced4972d6984f424f4ad96b120bdde9 |
| Local dist.tar.gz SHA-256 | 4524cbe762b22b2ddd9eba6b6cac9587e61d67f79fd960133bcf72cd33344b53 |
| Automated specimen build manifest SHA-256 | b0e85fa016edfe917137cdd465f7042ff3720506a3aedbf42ce9f3a308b32b78 |
| Manual specimen build manifest SHA-256 | 999ec094faf54bbcd3c3fc6d4c99ea85d8e655103938951d3dc5acad5e941a63 |

Local evidence is retained under `quality-reports/rc-b632a53/` outside Git and the served payload. This local archive has no Actions artifact ID or protected provenance.

## Owner-performed manual checks

| Suite | Owner result |
| --- | --- |
| Native Safari functional navigation | 8/8 passed |
| Theme preferences and persistence | 8/8 passed |
| Keyboard accessibility | 8/8 passed |
| 200% zoom and 320px reflow | 8/8 passed |
| JavaScript-disabled navigation | 8/8 passed |
| VoiceOver on production pages | 8/8 passed |
| Technical reading specimen | 8/8 passed |
| Physical mobile device | 8/8 passed |
| **Total** | **64/64 passed, zero reported defects** |

Owner confirmed macOS 27.2.1 (26B131), Safari 27.2 and iPhone 13 running iOS 27 with Safari. Mobile OS minor and Safari version unavailable after inquiry. Suite-level evidence only. VoiceOver covered the six production pages. The unchanged technical specimen was served separately. Both temporary listeners were stopped. Local testing does not verify production HTTPS or establish WCAG conformance.

The manual specimen source matches the repository fixture. Its generated stylesheet differs from the automated fixture. The reading page HTML matches after accounting for the stylesheet URL. Original 64/64 remains tied to the original artifacts. On 30 December the automated fixture was copied independently, verified against b0e85fa0… and served on loopback. The owner separately reported 8/8 passed with zero defects for heading order, section link, code keyboard entry and exit, code scrolling, table keyboard entry and exit, table scrolling, header and cell announcements and narrow reflow. The listener was stopped. Neither fixture enters production.

## Automated evidence and final gates

Candidate records show clean install, tree, unchanged lock, lint, formatting, strict Astro diagnostics, seven content tests, build, homepage guard, production and fixture quality checks, Chromium layout checks in both themes at 320, 390, 768 and 1440 pixels and axe at 390 and 1440. All 24 recorded cold Lighthouse runs scored 100 across six pages and two fixtures. These results are separate from the 64 manual checks.

During this review a nested copy using parent dependencies produced different CSS and six changed stylesheet references. Discard that output. A clean separate clone of b632a53 with Node 24.24.0, npm 11.21.3 and offline npm ci reproduced the approved site. Lint, format check, strict diagnostics, content tests and homepage guard passed again. Always compare clean builds. An earlier proposal draft also changed generated CSS through a utility word in prose. After rewording, the proposal-only comparison matched all 19 files. Repeat on the eventual committed SHA.

For the exact final protected revision require strict OpenSpec validation of the change and all specifications, successful Portfolio CI, reviewed install hooks, pinned .nvmrc, npm ci, npm ls --all, unchanged lock, npm run lint, format:check, check, test:content, build, homepage guard, quality, fresh full and omit-dev audits and npm run performance on the controlled host with matching bytes. Require three complete cold runs per page and fixture, each median at least 90. Retain reports, accessibility and privacy review, visual approval, immutable artifact identity and provenance. Stop on missing evidence.

For workflow or documentation changes compare the complete sorted path and SHA-256 manifest, including hidden files, with the baseline. Require exact equality and review the diff before reusing manual results. Recheck fixture identity separately. Changed HTML, style, scripts, fonts, assets, routes or fixture bytes require investigation, affected device, keyboard, VoiceOver, visual and performance retests and renewed approval. Repeat all suites for shared or unclear impact. Hosting, headers and live behavior always require fresh smoke tests.

## [Issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) · open

At 13:24 UTC npm audit --json and npm audit --omit=dev --json both exited 1 with findings. Local activation-full.json and activation-production.json each have SHA-256 fc1748d507243d0fd1737bc7ff6a953f1a9ffbeeb0e3ba3d8641a28aaf72f83f. Each is byte-identical to its prior report. No advisory, severity, range or path changed. Six entries in each, two high, four moderate and zero critical. Production dependency classification includes build tooling.

| Directly affected | Severity | Advisory | Affected range | First fixed |
| --- | --- | --- | --- | --- |
| css-what 7.0.0 | moderate | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | `>=3.0.0 <8.1.0` | 8.1.0 |
| css-what 7.0.0 | moderate | [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | `>=2.0.0 <8.1.0` | 8.1.0 |
| css-what 7.0.0 | moderate | [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | `>=3.0.0 <8.1.0` | 8.1.0 |
| domutils 3.2.2 | high | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | `>=1.3.0 <=4.0.2` | 4.1.0 |
| domutils 3.2.2 | moderate | [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w) | `>=3.1.0 <=4.0.2` | 4.1.0 |
| domutils 3.2.2 | moderate | [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) | `>=1.1.0 <=4.0.2` | 4.1.0 |
| domutils 3.2.2 | moderate | [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) | `>=1.0.0 <=4.0.2` | 4.1.0 |
| domutils 3.2.2 | moderate | [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) | `>=1.5.0 <=4.0.2` | 4.1.0 |
| domutils 3.2.2 | high | [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) | `>=2.8.0 <=4.0.2` | 4.1.0 |

Four inherited entries remain. @astrojs/mdx 8.2.1 inherits Astro 7.5.3 through its peer, Astro inherits SVGO 4.1.0 and SVGO depends on css-what directly and through css-select 6.0.0, which also imports domutils. Registry recheck found Astro 7.5.5 still requests SVGO ^4.1.0. SVGO requires css-what ^7 and css-select ^6. The latter requires domutils ^3.2.2. No compatible clean chain identified. Continue monitoring and keep #6 open until compatible remediation passes clean installation, audits and regression checks. No forced fixes or incompatible overrides.

No tracked SVG or MDX or inline SVG in src or public was found. Approved asset bytes match. No external feed ingestion, visitor-controlled parsing or deployed Node runtime was identified. Selector reserialization could compromise generated CSS and hostile selectors or trees could exhaust build resources. Preserve the SVG ban and trusted-content policy. Require explicit owner review of dependency, lock, executable content, workflow and asset changes before use. Current CI has read-only contents, no persisted checkout credentials, a 15-minute timeout and no deployment authority. No repository Actions secrets were listed. The timeout cannot prevent immediate resource exhaustion. Protected main requires Portfolio CI with administrator enforcement and zero mandatory approving reviews. Human input review remains procedural.

The existing github-pages environment restricts branches to main and now requires owner review with administrator bypass disabled. Activation introduces write authority, OIDC, stale approval and artifact substitution risks, public exposure of unintended bytes and replacement of a live site. A compromised sole owner could approve their own malicious change. Require the [design controls](design.md), proof of denial paths, explicit owner review and recovery readiness before accepting this exposure.

### Proposed production decision · unsigned

The pre-release decision covers b632a53 validation only and ends by 4 January 2027 at 00:00 Europe/Madrid or earlier on a documented trigger. Reassess before activation. It confers no production rights.

**Deployment window.** Propose one operation for one exact protected SHA and artifact, from explicit written Go until the earlier of 24 hours later or 4 January 2027 at 00:00 Europe/Madrid (3 January 23:00 UTC). Close the window on first use. Check before submission. Cancel pending work on expiry or revocation and reconcile any uncertain outcome. A retry or rollback needs fresh approval. A spent or elapsed window alone does not revoke a separate valid serving decision.

**Continued serving.** Separately propose permission to serve only those verified bytes after successful promotion, subject to smoke checks and unchanged controls, until an explicit recorded serving expiry no later than the same January cutoff. This may outlast the deployment window. Before expiry reassess #6 and obtain a fresh written decision or validated remediation and approval. Without continuing authority, contain by the deadline using an approved safe fallback or unpublish and verify removal. Pages has no automatic expiry here. Assign the owner to track and perform recovery before granting Go. Neither decision is signed or renewed.

For both decisions halt and reassess on changed evidence, SHA, bytes, dependencies, permissions, workflow, runtime or input trust, SVG or external intake, new advisory or exploit evidence, compatible remediation, abnormal resource use, output corruption, smoke failure or failed controls. Freeze new operations and investigate any served impact immediately. On exposure or lost serving authority follow [containment and recovery](design.md#failure-and-recovery). Record decisions, ID, hashes, times and fallback. Keep #6 open through validated remediation.

## Production smoke record · all pending

Record UTC time, deployment ID, SHA, expected and actual responses, evidence and reviewer for each row. Reject stale Jekyll responses, unexpected redirects and partial propagation. Compare decoded response bodies with approved public bytes.

| Scope | Required observation |
| --- | --- |
| Origin | Valid HTTPS at https://jcjimenezmont.github.io/ and HTTP upgrades to it. Each page has one correct self-canonical. |
| Direct loads | HTTP 200 on /, /about/, /projects/, /projects/clearwallet/, /blog/ and /blog/beyond-infrastructure/ with expected titles and content. |
| Crawl | Follow every internal link and fragment. Check styles, fonts, images, icons, response types and missing resources. |
| Interaction | Test light, dark and system preference across reloads plus mobile menu, keyboard focus, Escape and touch navigation. |
| Discovery | Parse robots.txt, sitemap.xml and rss.xml. Require exactly six unique canonical sitemap URLs and one published Beyond Infrastructure item with canonical link and GUID. |
| Sharing | Check titles, descriptions, Open Graph and card metadata, absolute share image and favicon links and image responses. |
| Exclusions | Inspect the entire payload for private material, secrets, drafts, fixtures, maps and reports. Require missing draft, withdrawn, /contact/ and /blog/reading-test/ routes to return 404. |
| Closeout | Stop on any failure and follow recovery. Only after all pass and separate authorization verify the deployed SHA for both v1.0.0 and the GitHub Release. |
