# Portfolio validation

The required job is **Portfolio CI** in the Validation workflow. Pull requests and pushes to main run on Ubuntu. Repeated runs for one PR or push ref supersede obsolete checks. Manual dry runs use their own event group. Jobs have read-only repository access. Checkout discards credentials and Node setup reads .nvmrc without dependency caching.

Run npm ci, npm run lint, npm run format:check, npm run check, npm run test:content and npm run build in order. A successful zero-page build is expected until the homepage is implemented.

## Dependencies

Dependabot checks npm and GitHub Actions weekly at the repository root. Review action changes against upstream release tags, full commit IDs and action manifests before merging. Check permission and runtime changes.

The checker uses volar-service-emmet 0.0.71 and registry-hosted @emmetio/css-parser 0.4.1. The previous Git dependency is gone. Keep testing clean installs without developer credentials.

## Recommended main protection

After observing the first successful run, require Portfolio CI from GitHub Actions, pull requests, resolved conversations and an up-to-date branch. Block deletion and force pushes. Require independent reviews when another maintainer is available. Keep the optional Pages dry run outside the required checks.

## Pages dry run and future activation

Manual dispatch calls validation at the selected revision. The final check rejects a missing homepage, an empty body or common placeholder text. Expect the current empty build to fail this dry run. Passing this heuristic cannot establish editorial approval. There is no upload, deployment job, environment or publication permission.

A separate reviewed activation change must first confirm the homepage is publishable. Restrict releases to validated main pushes or explicitly authorized manual revisions. Add an upload only after validation and homepage checks on that exact SHA. Pass the immutable artifact ID and source SHA to the dependent deployment job in the same run. Reject mismatches and never rebuild or select the latest artifact by branch. Serialize production releases without cancelling an active deployment. Reserve Pages and OIDC write permissions for the isolated protected deployment job. Require explicit environment approval for manual revisions and fail closed if unavailable.
