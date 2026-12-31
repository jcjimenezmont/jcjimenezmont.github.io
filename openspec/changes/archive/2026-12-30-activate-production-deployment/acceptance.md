# Portfolio v1.0.0 production acceptance · 30 December 2026 UTC

This final record supersedes provisional statuses in readiness, implementation and the [first incident](incident-52819905745.md). Historical deployment 8908298186 remained available through the failure. PR #16 switched to the pinned official uploader. The second deployment succeeded with the required ./ layout. The first server-side failure remains unattributed.

## Chain of custody

- Repository jcjimenezmont/jcjimenezmont.github.io, protected main source and workflow db08db7dff93aad84ddba0c2cdf06e831cf73274. [Portfolio CI](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52824995313) passed. Local clean install, tree and lock checks, lint, formatting, Astro check, seven content tests, build, homepage, quality, actionlint, strict OpenSpec and 24 Lighthouse runs passed. Identical production bytes preserve the owner’s 64/64 results and separate 8/8 automated specimen manual retest on their original artifacts. No claim of full conformance.
- [Run 52825451480](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52825451480), attempt 1. Validation 163521558501, promotion 163522416998 and smoke 163523518383 passed. Owner jcjimenezmont approved github-pages. Deployment 8967884030 reported success at 19:42:45 UTC with matching run link and SHA. The action payload selected artifact 18271279910, pages-52825451480-1-db08db7dff93aad84ddba0c2cdf06e831cf73274.
- SHA-256 verified against the owner proof, API and downloaded archive
  - ZIP f99ed41f5c43aa41d7c86eac40c1975030c1967cb2c1be2006af46ae6db609ba
  - TAR 7e852fbb8608bffc5a28a0a6761e267f58431396bbeebc8850c7f55c68d500c3
  - Content 29291de25d677811e0eaa1fabb5895401ced4972d6984f424f4ad96b120bdde9
  - Lock a519ce412b91cd69c5f7bc6aae81ab1cd37dcf235700e04f43a47c0d98b90ed3

Seven offline workflow test groups passed including event, actor, retry, stale head, timeout, approval, proof, duplicate and corrupt artifact refusals. Validation logs confirmed read-only Actions, Contents and Metadata. Only the approved publisher has Pages and OIDC write. Overlap and recovery were reviewed by scenario walkthrough. A second dispatch shares portfolio-production with cancellation disabled and must recheck head after waiting. Timeout before promotion blocks publication. Ambiguous results freeze retries pending history and byte comparison. See [recovery](design.md#failure-and-recovery). No live collision or destructive rollback was induced.

## Live acceptance · 19:49–19:52 UTC

Automated production checks confirmed HTTP 301 to canonical HTTPS and 200 with matching bodies for all six routes listed in [readiness](readiness.md). All 19 files matched b632a53 including the publicly readable empty .gitkeep. CSS, fonts, licenses, icons and share image passed. Chromium checked 47 link occurrences with internal targets and fragments, self-canonicals, titles, descriptions, Open Graph and card metadata. All theme choices persisted after reload. Mobile keyboard entry, focus, Escape and touch navigation passed. Robots allowed crawling and linked the sitemap. XML checks confirmed six distinct canonical locations and one Beyond Infrastructure RSS item with matching canonical link and GUID. Approved inventory and quality scans found no private content, drafts, fixtures or reports. /contact/, /blog/reading-test/, /blog/draft/, /blog/withdrawn/ and /quality-reports/ returned 404.

Separate owner release approval followed successful deployment. Annotated v1.0.0 object c00c9229f6b15662bbfa42ed574233f39ac482ab peeled locally and remotely to the deployed SHA. The public [GitHub Release](https://github.com/jcjimenezmont/jcjimenezmont.github.io/releases/tag/v1.0.0) confirmed the same tag and target at 19:52:34 UTC.

## Owner handover

The owner’s run-specific GO issued 19:41:17 UTC approved the nine advisories, non-atomic name lookup under the single-writer controls, and continued serving of these bytes. The one operation was consumed. PAGES_AUTHORIZATION was removed and both environment and repository lists verified empty. No authority remains for retries.

Both audits still matched the reviewed digest 8261e9e56bb7ad39e675a5a7f84bdf23937e71d1f55410d5fb80178a67c41459 (two high and four moderate package entries, including four inherited). Keep [#6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) open and monitor upstream until compatible fixes pass clean install, audits and regression checks. Preserve trusted inputs, SVG prohibition, owner review, protected main, required CI and protected approval.

Continued serving remains authorized only for verified bytes until **4 January 2027 at 00:00 Europe/Madrid** (3 January 23:00 UTC) or earlier on a [reassessment trigger](readiness.md). The owner must reassess before expiry and record a new explicit decision. No automatic renewal or automatic takedown. Freeze operations on changed risk, evidence, controls or smoke failure. Without valid authority by the deadline use a separately authorized verified fallback or unpublish and confirm removal of routes and assets after propagation. For exposure immediately contain, check caches and revoke affected credentials. Preserve evidence and require fresh approval before recovery.
