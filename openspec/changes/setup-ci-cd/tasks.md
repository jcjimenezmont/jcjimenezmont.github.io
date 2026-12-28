## 1. Implementation and verification

- [ ] 1.1 Configure Portfolio CI on pull requests and main pushes. Read .nvmrc, test cold npm ci, lint, format:check, check and build.
- [ ] 1.2 Review and pin full action SHAs, restrict job permissions and cancel obsolete CI runs per PR or branch.
- [ ] 1.3 Configure weekly Dependabot updates for npm and github-actions at /.
- [ ] 1.4 Document recommended main protection and the exact Portfolio CI required check.
- [ ] 1.5 Prepare manual Pages dry runs and disabled deployment with homepage validation, same-run artifact handoff, environment protection and serialized releases. Document later activation prerequisites.
- [ ] 1.6 Verify PR, main, failed check, overlapping run, missing or placeholder homepage and denied dispatch cases. Simulate future authorized release without publishing or enabling automatic deployment.
