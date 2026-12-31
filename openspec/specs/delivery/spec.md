# delivery Specification

## Purpose

Define repeatable pull request checks, dependency maintenance and controls that keep unfinished portfolio builds unpublished.

## Requirements

### Requirement: Continuous integration and dependency updates
The portfolio SHALL run npm ci, lint, format:check, check and build with the .nvmrc runtime and schedule weekly Dependabot checks for npm and github-actions at /.

#### Scenario: A pull request or failing build runs
- **WHEN** a pull request or failing build runs
- **THEN** checks report their result without deployment access or publication

### Requirement: Authorized Pages deployments
The workflow SHALL accept only a fresh owner dispatch on current protected main after explicit activation approval. The protected github-pages environment SHALL restrict deployments to main and require owner review of the exact evidence while permitting the sole initiating owner to approve.

#### Scenario: A manual run requests another revision
- **WHEN** a request targets a tag, another branch, stale SHA, unauthorized actor or retry
- **THEN** promotion is denied even if that revision previously passed CI

#### Scenario: Owner reviews a valid run
- **WHEN** the sole owner initiates a valid run
- **THEN** promotion waits for their separate recorded environment approval, current risk disposition and deployment authorization and fails closed on denial, expiry or missing evidence

### Requirement: Required CI and workflow isolation
Every pull request and push to main SHALL run Portfolio CI using .nvmrc and npm ci followed by npm run lint, npm run format:check, npm run check and npm run build. Actions SHALL use reviewed full commit SHAs and job-specific minimum permissions. The project SHALL document branch protection and required checks.

#### Scenario: Superseded validation
- **WHEN** another commit arrives on the same pull request
- **THEN** obsolete validation is cancelled without interrupting unrelated checks or active deployments

#### Scenario: Protected main
- **WHEN** any required command fails
- **THEN** Portfolio CI fails and the recommended protection prevents merging without a passing result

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

### Requirement: Verified same-run promotion with the official Pages action
One authorized uploader SHALL create exactly one immutable artifact named for the current run, attempt and revision, with no overwrite or alternate writers. Promotion SHALL use only the commit-pinned official actions/deploy-pages and the verified name, without checkout, rebuild or project code in the privileged job. The owner SHALL explicitly accept the residual second lookup by name. This requirement makes no atomic ID selection guarantee.

#### Scenario: Verify the owner proof
- **WHEN** validation completes and the owner approves the protected job
- **THEN** immediately before promotion recheck the exact ID, name, repository, protected SHA, successful Portfolio CI, workflow, run, attempt, lock, transport, archive and content digests against the approved record

#### Scenario: Absent or mismatched authorization
- **WHEN** promotion was not requested or the environment review, production risk, name-resolution decision, continued-serving permission, owner proof or bounded dates are missing, ambiguous, malformed, denied, expired or mismatched
- **THEN** the Pages action does not execute

#### Scenario: Artifact substitution before handoff
- **WHEN** a listed artifact is absent, expired, duplicated, unexpected or inconsistent with the approved identity or bytes
- **THEN** verification stops without passing a name to the action

#### Scenario: Official action resolves the name again
- **WHEN** the current owner explicitly approves the exact evidence and the remaining name-resolution risk under the reviewed single-writer assumptions
- **THEN** the pinned action may resolve the unique verified name within this run, and any change to trusted writers, isolation or serialization requires reassessment before publication

#### Scenario: Reconcile promotion
- **WHEN** the official action reports success
- **THEN** correlate the successful environment deployment with the exact revision, run and canonical origin, recheck the sole artifact listing and compare every approved public response with the manifest, freezing release and invoking recovery on missing or inconsistent evidence

#### Scenario: Produce and verify a Pages-compatible archive
- **WHEN** validation packages the approved site
- **THEN** use the pinned official Pages uploader once after checking the source inventory and rejecting links, preserve .gitkeep, require the ./ root and canonical ./ member names, reject unexpected directories, unsafe types, duplicate paths or unapproved files, and compare the normalized manifest with all 19 approved files

#### Scenario: Bind fresh container bytes
- **WHEN** the uploader returns its immutable ID
- **THEN** compare the downloaded ZIP with GitHub's transport digest and its sole artifact.tar with the runner archive, bind both actual digests and the unchanged content digest to a new run-specific proof, and repeat archive validation before authorized promotion
