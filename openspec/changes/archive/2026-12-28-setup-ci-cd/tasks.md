## 1. Implementation and verification

- [x] 1.1 Configure Portfolio CI on pull requests and main pushes. Read .nvmrc, test cold npm ci, lint, format:check, check and build.
- [x] 1.2 Review and pin full action SHAs, restrict job permissions and cancel obsolete CI runs per PR or branch.
- [x] 1.3 Configure weekly Dependabot updates for npm and github-actions at /.
- [x] 1.4 Document recommended main protection and the exact Portfolio CI required check.
- [x] 1.5 Prepare manual Pages dry runs and homepage validation. Document deferred artifact, protection and serialization requirements without enabling publication.
- [x] 1.6 Verify main, PR, failure reporting, manual cancellation and the readiness guard. Record deferred cases below.

## Local evidence and remaining verification

- Node 24.24.0 and npm 11.21.3 on macOS ARM64 passed two cold installs with empty homes and caches, SSH disabled and no developer credentials. The parser download used HTTPS at the locked SHA. The lockfile stayed unchanged. Review npm audit findings separately before publication.
- Lint, formatting, Astro check and static build passed. Zero pages remain expected. Verified checkout v7.0.1 and setup-node v7.2.0 against upstream tags and manifests. actionlint 1.7.12 passed. Parsed both workflows and Dependabot schedules locally.
- Tested the manual guard with missing, blank, script-only, smoke-test, coming-soon and ordinary text fixtures. Only ordinary text passed. Publication is absent for every outcome.
- The owner deferred artifact upload, environment setup, release serialization and publishing to a separate activation change. The same-run artifact contract is documented in docs/ci.md.

## Approved remote validation at 53cfb29

- [Portfolio CI](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374681395) passed on Ubuntu 26.04, Node 24.24.0. npm ci installed 467 packages. Lint, format:check, check and the zero-page build passed.
- Dependabot [npm](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374692248) and [Actions](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374692185) jobs succeeded. Independent PR checks passed for [checker #1](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374864291) and [Astro #3](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374947247). [TypeScript #2](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374903161) correctly failed on npm ci with ERESOLVE against the checker peer range.
- Overlapping manual runs [cancelled the first](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374704564) and [rejected the second](https://github.com/jcjimenezmont/jcjimenezmont.github.io/actions/runs/52374724825) after validation because dist/index.html was absent. Pages source switched to workflow. No new deployment occurred. Last deployed commit remained 29c564f.
- Same-PR cancellation remains untested. On a future PR push a second revision while the first job runs and check that only its predecessor is cancelled. Manual release authorization, denial and artifact transfer remain outside this dry-run change until separate activation approval.
