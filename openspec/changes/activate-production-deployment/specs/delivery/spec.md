## MODIFIED Requirements

### Requirement: Authorized Pages deployments
The workflow SHALL accept only a fresh owner dispatch on current protected main after explicit activation approval. The protected github-pages environment SHALL restrict deployments to main and require owner review of the exact evidence while permitting the sole initiating owner to approve.

#### Scenario: A manual run requests another revision
- **WHEN** a request targets a tag, another branch, stale SHA, unauthorized actor or retry
- **THEN** promotion is denied even if that revision previously passed CI

#### Scenario: Owner reviews a valid run
- **WHEN** the sole owner initiates a valid run
- **THEN** promotion waits for their separate recorded environment approval, current risk disposition and deployment authorization and fails closed on denial, expiry or missing evidence

### Requirement: Publication readiness
The workflow SHALL keep publication disabled until separately authorized, serialize production operations, separate read-only validation from privileged promotion and grant Pages and OIDC write only to the protected deployment job.

#### Scenario: Successful empty build
- **WHEN** a PR, push or pre-activation run succeeds
- **THEN** it cannot publish or provide a deployable artifact to a privileged job

#### Scenario: Unpublishable output after activation
- **WHEN** a homepage is missing, blank or unapproved or any gate fails
- **THEN** production artifact upload and promotion are blocked

#### Scenario: Competing dispatches
- **WHEN** another production operation is requested
- **THEN** it cannot interrupt or overlap active deployment and verification, and queued work must recheck the protected head

#### Scenario: Artifact substitution
- **WHEN** run, attempt, workflow, SHA, immutable ID, unique name, provenance or any approved digest differs or is unavailable
- **THEN** deployment fails without rebuilding, running project code or selecting a substitute
