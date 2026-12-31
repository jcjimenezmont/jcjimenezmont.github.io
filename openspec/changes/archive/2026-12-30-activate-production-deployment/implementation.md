# Implementation review · 30 December 2026

> Historical checkpoint. See [final production acceptance and owner handover](acceptance.md) for the superseding decision and results.

**No-Go pending separate owner authorization.** The owner selected Option A for implementation. Selection alone grants no permission to accept residual production risk or publish. The owner approved implementation only after reviewing the six proposal documents. See [readiness](readiness.md) for the candidate, retest, unsigned decisions and recovery. The earlier locked merges remain distinct from this pending activation PR.

## Effective controls

- The GitHub API returned one administrator, jcjimenezmont (220719687). Protected main still requires Portfolio CI with admin enforcement and zero mandatory approving PR reviews. Explicit owner review remains necessary for workflow, executable content, asset, dependency and lock changes. Read-only PR validation never calls the Pages workflow.
- On github-pages (32421601621), the sole deployment branch policy is branch main. Required reviewer rule 78821774 names only user 220719687. API readback after configuration and after rehearsal confirmed prevent_self_review=false and can_admins_bypass=false. The initiating owner can review, with no administrator bypass of current rules. An administrator could still edit settings. Recheck for drift before each run. No environment secrets were listed.
- A separate portfolio-approval-test environment (32664489005) restricted to feature/activate-production-deployment used the same reviewer and bypass settings. Both probes at 240d2a47aabed170a235adae9fe9e7a700f9cd70 waited for review. The pending API confirmed the initiating account could review. [Rejection](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52769077903) failed the job and [approval](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52769083166) let it finish successfully. Probe jobs had no checkout, permissions or publication steps. These were test decisions using the authenticated owner account, separate from any production approval. The probe workflow was removed. No branch exception was added to github-pages.
- The [implementation](../../../../.github/workflows/pages.yml) restricts validation to original owner dispatch on current protected main, explicit full SHA and successful push CI. Checks repeat after waiting. Default permissions are empty. The rehearsal log shows Actions, Contents and Metadata read only. The protected deployment job alone declares Pages and OIDC write plus Actions and Contents read. It never checks out, installs or runs project code. No privileged token has been issued for this implementation. Validation is the default. Promotion requires a deliberate request, a protected owner approval and a successful run-specific authorization check. A single concurrency group protects the full operation without cancelling an active run. Approval timeout or denial cannot trigger a fallback deployment.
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

[Packaging and verification](../../../../.github/pages.py) now checks the lock and approved input tree before the official uploader packages dist. See [the incident evidence](incident-52819905745.md) for the change from the original rehearsal. Only the uploader ID is an action output. Verify the actual ZIP against the artifact API digest and the enclosed TAR against the runner copy. Rehash normalized file names and bytes independently in validation and the protected preflight. Pass the new ID and both container hashes forward only after verification.

**Residual selection limitation.** [deploy-pages v5.0.1 metadata lookup](https://github.com/actions/deploy-pages/blob/368f82528645a54fb793d4d04e342629a3f51346/src/internal/api-client.js#L53-L130) filters by name. Its [deployment code](https://github.com/actions/deploy-pages/blob/368f82528645a54fb793d4d04e342629a3f51346/src/internal/deployment.js#L74-L88) forwards the returned ID. An offline test of these pinned functions with mocked listing and request clients selected 18247679250 for the recorded listing and rejected missing or duplicate matches. A sole same-name substitute with ID 999 was selected by the action alone. Our verifier rejects this substitution before handoff. The action does not accept an expected ID and repeats lookup after preflight. There is no atomic assertion at selection. No actual Pages API request was made. The mocked listing demonstrates lookup behavior only. No ordinary contributor or independent run was shown able to replace a same-run artifact.

## Acceptance boundary

The owner selected the pinned official action because the workflow has one owner, one uploader, fresh hosted runners and serialized operations. The uploader creates exactly one run-specific artifact with overwrite disabled. No other step may upload, delete or replace it. The PR workflow cannot supply a release artifact. Actions read permission alone does not exclude uploads through the separate runner artifact service. Trust the reviewed workflow, pinned actions, GitHub service, owner, build inputs and runner isolation. Revoke authorization on any new writer, compromised runner, altered settings, changed source, changed risk or uncertain provenance.

A same-name substitution after the final check could redirect publication if an unexpected writer could remove the approved object and leave a single substitute before the second lookup. Deletion alone should block selection. Concurrency cannot exclude privileged activity outside this workflow. The action does not accept an expected ID. Explicit owner acceptance of this gap is mandatory for each production decision. Detect discrepancies after promotion by checking the latest github-pages deployment, successful status, exact run link, source SHA, canonical origin, unchanged same-run artifact listing and hashes of all 18 public responses. These observations cannot prove which immutable ID was selected internally. Stop on failure and follow [recovery](design.md#failure-and-recovery).

## Non-publishing verification

Protected main b233c000d3762edfcef12e9722f1dd75285df81c retained the previous lock. The actual environment blocked [rejection](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52772528094) and allowed [approval](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52772570432) by the initiating owner. The permissionless rehearsal verified a temporary NO-GO marker while waiting for review. It was removed. [Locked validation](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52772833028) verified test artifact 18250397074 with the approved manifest. That ID cannot be reused.

Run python3 -B .github/pages_test.py after the build. Tests execute the actual inline preflight and identity checks with mocked metadata, time and synthetic authorization, including denial, bad digests, stale run, duplicate artifact, bypass and expiry cases. The live privileged path and public smoke remain untested.

## Owner procedure after separate merge approval

1. Confirm the final protected main SHA and successful push Portfolio CI. Repeat the [quality and risk gates](readiness.md), verify the single writer and protection settings and record recovery evidence. Keep PAGES_AUTHORIZATION absent during validation-only runs. No-Go on any mismatch.
2. In Actions choose Pages candidate and owner-authorized promotion. Select main, enter the exact full SHA and explicitly enable promote only when requesting a real release. A validation-only run cannot be upgraded or reused. Do not rerun. Wait for validation and the protected review request.
3. Independently compare the verified summary with the commit, CI, unique artifact ID, ZIP, tar, lock and manifest. Record the separate signed decisions on issue #6, name resolution, one deployment and continued serving. Reject if any is missing. In Settings → Environments → github-pages set the non-secret environment variable PAGES_AUTHORIZATION while the job is waiting. Use exactly the JSON fields below. The example is deliberately invalid.

```json
{
  "proof": null,
  "owner": 220719687,
  "decision": "NO-GO",
  "risk": "unsigned",
  "name_resolution": "unsigned",
  "serving": "unsigned",
  "issued": 0,
  "deploy_until": 0,
  "serve_until": 0
}
```

4. Only for explicit Go, replace proof with the complete verified summary JSON object unchanged. Set decision to GO, risk and serving to approved and name_resolution to accepted. Use integer UTC epoch seconds for issuance, deployment expiry and serving expiry. Deployment must start before its expiry, at most 24 hours after issuance and no later than serving expiry. Both expire by 1799017200 (4 January 2027 at 00:00 Madrid). No renewal. The variable is an owner record protected by repository access and the independent review step, without a cryptographic signature.
5. Approve only that waiting github-pages job as owner. If revoking, cancel the pending operation immediately and reconcile status. Clearing a variable alone cannot revoke an already running job. Remove the variable after use or denial. Record deployment and smoke results. Manually complete the remaining [smoke matrix](readiness.md) and monitor serving expiry. GitHub does not automatically unpublish. Require separate authority for any tag or release.
