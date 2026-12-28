## 1. Implementation and verification

- [x] 1.1 Configure Portfolio CI on pull requests and main pushes. Read .nvmrc, test cold npm ci, lint, format:check, check and build.
- [x] 1.2 Review and pin full action SHAs, restrict job permissions and cancel obsolete CI runs per PR or branch.
- [x] 1.3 Configure weekly Dependabot updates for npm and github-actions at /.
- [x] 1.4 Document recommended main protection and the exact Portfolio CI required check.
- [x] 1.5 Prepare manual Pages dry runs and homepage validation. Document deferred artifact, protection and serialization requirements without enabling publication.
- [ ] 1.6 Verify PR, main, failed check, overlapping run, missing or placeholder homepage and denied dispatch cases. Simulate future authorized release without publishing or enabling automatic deployment.

## Local evidence and remaining verification

- Node 24.24.0 and npm 11.21.3 on macOS ARM64 passed two cold installs with empty homes and caches, SSH disabled and no developer credentials. The parser download used HTTPS at the locked SHA. The lockfile stayed unchanged. Review npm audit findings separately before publication.
- Lint, formatting, Astro check and static build passed. Zero pages remain expected. Verified checkout v7.0.1 and setup-node v7.2.0 against upstream tags and manifests. actionlint 1.7.12 passed. Parsed both workflows and Dependabot schedules locally.
- Tested the manual guard with missing, blank, script-only, smoke-test, coming-soon and ordinary text fixtures. Only ordinary text passed. Publication is absent for every outcome.
- The owner deferred artifact upload, environment setup, release serialization and publishing to a separate activation change. The same-run artifact contract is documented in docs/ci.md.
- Pending GitHub execution for Linux installation, PR and main events, failed checks, cancellation isolation, manual dispatch and Dependabot recognition. Future authorization and release simulation remain deferred to activation.
