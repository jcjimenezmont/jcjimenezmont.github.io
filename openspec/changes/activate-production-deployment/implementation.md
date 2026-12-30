# Implementation review · 30 December 2026

**No-Go for publication.** The owner approved implementation only after reviewing the six proposal documents. See [readiness](readiness.md) for the candidate, retest, unsigned decisions and recovery. No main merge, Pages publication, release or production exception was authorized.

## Effective controls

- The GitHub API returned one administrator, jcjimenezmont (220719687). Protected main still requires Portfolio CI with admin enforcement and zero mandatory approving PR reviews. Explicit owner review remains necessary for workflow, executable content, asset, dependency and lock changes. Read-only PR validation never calls the Pages workflow.
- On github-pages (32421601621), the sole deployment branch policy is branch main. Required reviewer rule 78821774 names only user 220719687. API readback after configuration and after rehearsal confirmed prevent_self_review=false and can_admins_bypass=false. The initiating owner can review, with no administrator bypass of current rules. An administrator could still edit settings. Recheck for drift before each run. No environment secrets were listed.
- A separate portfolio-approval-test environment (32664489005) restricted to feature/activate-production-deployment used the same reviewer and bypass settings. Both probes at 240d2a47aabed170a235adae9fe9e7a700f9cd70 waited for review. The pending API confirmed the initiating account could review. [Rejection](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52769077903) failed the job and [approval](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52769083166) let it finish successfully. Probe jobs had no checkout, permissions or publication steps. These were test decisions using the authenticated owner account, separate from any production approval. The probe workflow was removed. No branch exception was added to github-pages.
- The [implementation](../../../.github/workflows/pages.yml) restricts validation to original owner dispatch on current protected main, explicit full SHA and successful push CI. Checks repeat after waiting. Default permissions are empty. The rehearsal log shows Actions, Contents and Metadata read only. The dormant deployment job alone declares Pages and OIDC write plus Actions and Contents read. It never checks out, installs or runs project code. No privileged token has been issued for this implementation. A constant false guard blocks it even with variables or approval. A single concurrency group protects the full operation without cancelling an active run. Approval timeout or denial cannot trigger a fallback deployment.
- Historical Pages deployment 8908298186 remains the latest for github-pages. Issue #6 remains open. Both registry audits matched the reviewed vulnerability objects, canonical SHA-256 8261e9e56bb7ad39e675a5a7f84bdf23937e71d1f55410d5fb80178a67c41459. Findings are present. Any audit change or error stops packaging pending review.

## Rehearsal artifact

[Branch run](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52769313095) used a temporary read-only branch entry point and the real build, quality, packaging, upload and verification steps. This proves an identity chain for test bytes only. No protected release SHA or production artifact is designated.

| Field | Verified value |
| --- | --- |
| Source and workflow | bd35ff2261454b7753ab22e064cefccc1ffe256e |
| Run / attempt | 52769313095 / 1 |
| Immutable ID, two-day retention | 18247679250 |
| Unique name | pages-52769313095-1-bd35ff2261454b7753ab22e064cefccc1ffe256e |
| Transport ZIP SHA-256 | fd6d11dd4d30e8af635789a0b24516b36d6f45dd132952a9fd02e801488caf10 |
| artifact.tar SHA-256 | 5969cf05e89be3723173ccc4b0d57ec5f9f9886d462f666adb80d9288282f746 |
| File manifest SHA-256 | 29291de25d677811e0eaa1fabb5895401ced4972d6984f424f4ad96b120bdde9 |

[Packaging and verification](../../../.github/pages.py) checks the lock and complete inventory, including .gitkeep. It rejects links and unexpected files, packages once, reads back the tar, verifies the sole same-run artifact by ID and downloads its ZIP. Transport bytes must match both GitHub metadata and [upload-artifact v7.0.2](https://github.com/actions/upload-artifact/tree/cf430e030ddbb5b0abf93d22962f4752f3646cd9) output. Tar and unpacked content must match too. Repository, source, workflow and attempt are included in the run summary. This is run provenance without a signed attestation. The privileged preflight checks the approved proof and identical ZIP again.

**Blocking selection limitation.** [deploy-pages v5.0.1 metadata lookup](https://github.com/actions/deploy-pages/blob/368f82528645a54fb793d4d04e342629a3f51346/src/internal/api-client.js#L53-L130) filters by name. Its [deployment code](https://github.com/actions/deploy-pages/blob/368f82528645a54fb793d4d04e342629a3f51346/src/internal/deployment.js#L74-L88) forwards the returned ID. An offline test of these pinned functions with mocked listing and request clients selected 18247679250 for the recorded listing and rejected missing or duplicate matches. A sole same-name substitute with ID 999 was selected by the action alone. Our verifier rejects this substitution before handoff. The action does not accept an expected ID and repeats lookup after preflight. There is no atomic assertion at selection. No actual Pages API request was made. Keep the hard lock until a reviewed guarantee is available. Do not substitute a custom publisher or token.

## Verification and next checkpoint

Run python3 -B .github/pages_test.py after the build. Four groups cover valid dispatch, PR, push, tag, branch, owner, retry, stale head, failed CI, ID substitution, ambiguity, expiry, altered digests, content, links, timeout and the inline approval preflight with mocked API and clock. The lock and concurrency policy are checked statically. Fake approval values exist only inside tests. No live overlapping deployment or destructive rollback was exercised. A failed gate preserves the historical site. An uncertain outcome freezes releases until reconciled. A privacy incident requires immediate containment under the [recovery plan](design.md#failure-and-recovery).

Request separate review before merging even this locked increment. For real environment-path verification propose a further main-only, permissionless review probe with no deploy action, after explicit approval. Do not weaken the main restriction. Exercise both outcomes there. Revalidate exact protected SHA, CI and generated bytes after every merge. The default-branch workflow and protected-environment token access cannot be certified by the branch rehearsal. No live release until those checks and the ID limitation are resolved.

## Proposed authorization procedure

1. After separately reviewed resolution of blockers, freeze the protected SHA. Confirm current CI, issue #6, owner input review, environment readback and recovery baseline. Manually dispatch that full SHA from main. A new run always requires new evidence.
2. Review the run summary, full gates, exact content and specimen hashes, measurement evidence and the two written time limits in [readiness](readiness.md). Record the owner's separate risk and deployment decisions. No-Go means reject the job. Do not retry a stale attempt.
3. Only for explicit Go, bind a non-secret github-pages environment variable PAGES_AUTHORIZATION to that run. Its JSON fields are proof (the complete verified summary object), owner (numeric ID), decision (GO), risk (approved), issued, deploy_until and serve_until (UTC epoch seconds). Verify environment variable availability and permissions in a non-publishing exercise first. Approve the waiting job separately. Missing data, drift, elapsed time or a revoked decision requires rejection or cancellation. Clear the variable after use. No authorization value has been set.
4. Only a future reviewed unlock may promote. Check deployment identity and complete the live smoke matrix including interactive checks. Retain the operating freeze through manual verification. Follow recovery on failure. Obtain separate owner authority before tagging or creating a GitHub Release.
