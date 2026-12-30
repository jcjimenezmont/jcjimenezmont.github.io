See [implementation evidence](implementation.md) and [manual retest](readiness.md). Unchecked tasks include live verification gaps.

## 1. Review and implementation authorization

- [x] 1.1 Record proposal review and separate authorization to implement. Preserve the current dry run until authorized.
- [x] 1.2 Review action SHAs, owner identity, contributor trust controls, environment support, existing Pages deployment and fallback.

## 2. Implement and prove isolation without publication

- [x] 2.1 Preserve protected main and required CI. Implement owner-only dispatch, bounded validation, concurrency and protected approval with no sole-owner deadlock.
- [x] 2.2 Package once and verify extracted bytes, provenance and exact ID before the non-atomic official name lookup with no rebuild or privileged source execution.
- [ ] 2.3 Exercise denied PR, push, tag, wrong actor, stale head, retry, expired approval, missing or tampered artifact, duplicate name, timeout, overlapping runs and recovery scenarios without publishing. Record effective permissions.
- [x] 2.4 Validate OpenSpec strictly, review changes and record evidence before marking tasks complete.

## 3. Final release checkpoint

- [ ] 3.1 Freeze the final protected SHA. Repeat all readiness gates, compare manifests and document manual evidence reuse or retests.
- [ ] 3.2 Reassess #6 with fresh audits and compatible upstream review. Obtain separate written production disposition and activation authority. Keep #6 open until remediation is validated.
- [ ] 3.3 Record previous deployment, fallback, exact candidate approval and evidence. Stop unless owner authorizes production dispatch.

## 4. Authorized operations only

- [ ] 4.1 Validate dispatched SHA, approve immutable ID and digests, recheck all gates and promote once. Record deployment metadata.
- [ ] 4.2 Complete the smoke matrix and record results. Halt and recover on failure.
- [ ] 4.3 After success and separate permission, create v1.0.0 and GitHub Release at the verified deployed SHA. Check both targets.
- [ ] 4.4 Retain evidence, track issue #6 through remediation and archive the change after verification.
