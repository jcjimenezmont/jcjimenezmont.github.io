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
The portfolio SHALL permit deployment only after successful checks on a main push or explicitly authorized manual dispatch.

#### Scenario: A manual run requests another revision
- **WHEN** a manual run requests another revision
- **THEN** the exact revision requires protected environment approval by an authorized reviewer before deployment and denial blocks publication

### Requirement: Required CI and workflow isolation
Every pull request and push to main SHALL run Portfolio CI using .nvmrc and npm ci followed by npm run lint, npm run format:check, npm run check and npm run build. Actions SHALL use reviewed full commit SHAs and job-specific minimum permissions. The project SHALL document branch protection and required checks.

#### Scenario: Superseded validation
- **WHEN** another commit arrives on the same pull request
- **THEN** obsolete validation is cancelled without interrupting unrelated checks or active deployments

#### Scenario: Protected main
- **WHEN** any required command fails
- **THEN** Portfolio CI fails and the recommended protection prevents merging without a passing result

### Requirement: Publication readiness
The Pages workflow SHALL remain disabled for publication until a publishable homepage is approved and release is explicitly enabled in a separate review. Deployment SHALL use only the validated artifact, serialize releases and isolate Pages and OIDC write permissions.

#### Scenario: Successful empty build
- **WHEN** main passes CI or a manual run is requested before activation
- **THEN** no deployment or publication occurs even if a temporary index file exists

#### Scenario: Unpublishable output after activation
- **WHEN** the checked artifact lacks a nonblank, publishable homepage
- **THEN** publication is blocked before artifact upload
