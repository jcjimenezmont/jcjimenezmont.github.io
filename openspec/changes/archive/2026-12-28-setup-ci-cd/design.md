## Context

Catch regressions immediately after bootstrap and control Pages releases. See the [portfolio architecture](../../architecture.md).

## Goals / Non-Goals

Portfolio automation and dependency maintenance only. No profile workflow changes.

## Risks / Trade-offs

A manual trigger alone does not establish approval. Disable manual deployment if protection is unavailable.

## CI and branch protection

Use pull_request and push to main with no path filters. Give the check a stable, unique job name, Portfolio CI. Cancel superseded validations by workflow and pull request number or branch. Read Node from .nvmrc, run npm ci with a clean workspace, then npm run lint, npm run format:check, npm run check and npm run build in order. A successful zero-page build is valid for CI. Verify cold installation without SSH credentials because the lockfile includes a Git dependency.

Recommend requiring pull requests, resolved conversations, an up-to-date branch and the Portfolio CI check from GitHub Actions on main after the first successful run. Block force pushes and deletion. Require independent review when another maintainer is available. Keep deployment out of required merge checks. Document these settings without changing the remote.

## Workflow boundaries

Start with empty permissions. Grant validation only contents read, disable persisted checkout credentials and keep secrets and deployment tokens away from pull requests. Review the upstream source and release for every action, pin its full commit SHA and annotate its version. Schedule weekly npm and github-actions Dependabot updates at / and review new hashes before merging.

Prepare a separate Pages workflow with a reusable validation path. Initially allow only manual dry runs with publication jobs disabled in tracked configuration. Leave automatic triggers and Pages activation out of this change. A later reviewed change must confirm a publishable homepage and explicitly enable release. A file alone cannot establish editorial readiness.

After activation, allow only successful main pushes or explicitly approved manual revisions. Validate the exact revision with the same checks. Reject missing, blank or placeholder dist/index.html before uploading the checked output. Deploy that artifact from the same run without rebuilding. Only the isolated github-pages environment job may receive pages write and id-token write. Require protected approval for manual revisions and fail closed if unavailable. Serialize releases in a shared Pages group without cancelling an active deployment.
