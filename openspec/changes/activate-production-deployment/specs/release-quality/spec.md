## MODIFIED Requirements

### Requirement: Static artifact and release controls
Quality validation SHALL preserve protected main, required Portfolio CI, read-only pull requests and disabled publication until separately authorized. Each release SHALL pass all quality gates on its exact revision and promote only its verified artifact.

#### Scenario: Inspect a release candidate
- **WHEN** the candidate is built and its manifest, public routes, metadata, assets, internal links and fragments are checked
- **THEN** direct loads and internal targets resolve, the owner can trace evidence to the exact artifact and credentials, private data, drafts, test content or unexpected files block readiness

#### Scenario: Review activation and rollback without deploying
- **WHEN** all quality evidence and the proposed runbook are reviewed
- **THEN** the runbook identifies approval gates, checked artifact, smoke tests, rollback triggers, recovery and first-release fallback, and no deployment, permission escalation or branch protection change occurs

#### Scenario: Workflow or documentation changes
- **WHEN** a release revision differs only in automation or documentation
- **THEN** repeat the gates and compare every generated path and byte with the reviewed manifest before carrying forward applicable manual results, blocking differences until investigated and retested

#### Scenario: Verify publication
- **WHEN** promotion succeeds
- **THEN** verify HTTPS, six routes, discovery, assets, metadata, interactions and privacy against the approved inventory and record deployment identity before separately authorized tagging and release at the deployed SHA

#### Scenario: Production verification fails
- **WHEN** smoke checks fail or exposure is suspected
- **THEN** stop release creation, initiate containment and approved recovery, and repeat verification before resuming
