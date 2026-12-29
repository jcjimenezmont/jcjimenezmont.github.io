# Portfolio engineering conventions

This is the portfolio repository, jcjimenezmont/jcjimenezmont.github.io. Keep the GitHub profile repository independent. Never scaffold or deploy the portfolio from the profile repository.

## Change control

Read [the architecture and roadmap](openspec/architecture.md) and the relevant OpenSpec change. Wait for explicit approval of the revised bootstrap before writing application code. Keep changes separate and validate each with `openspec validate <change-id> --strict`. Record test evidence before checking off tasks. Archive after verification.

## Portfolio tooling

- Use Astro 7 static output and Node.js 24 LTS. Pin an exact supported 24.x patch in .nvmrc at bootstrap, declare engines.node as `>=24 <25` and use the same file locally and in Actions. Recheck compatibility on upgrades.
- Commit package-lock.json. Use npm ci for clean installs. Review intentional dependency and lockfile updates together. Justify each dependency.
- Use npm run dev (development server), npm run preview (local production preview), npm run lint (ESLint), npm run format (Prettier write), npm run format:check (Prettier check), npm run check (astro check with strict TypeScript), npm run test:content (schema, publication and isolated rendering tests) and npm run build (astro build). Include Astro files. CI runs all non-mutating checks and the build.
- In setup-ci-cd configure weekly Dependabot updates for npm and github-actions at /. Pin external actions to reviewed commit SHAs. Default permissions to none and grant only job-specific access. Never expose deployment privileges to pull requests.

## Site rules

Use semantic HTML, reusable Astro components and Tailwind tokens. Keep scripts minimal. No additional frontend framework or backend. Serve at https://jcjimenezmont.github.io/ with Astro's default root base.
Keep English copy separate from templates. Use only confirmed public facts. Never invent professional results, metrics, links or project details. Exclude proprietary employer information, credentials and private contact data even from drafts and fixtures. Review MDX as executable code.
Preserve keyboard access, focus visibility, contrast, reduced motion and reading without scripts. Apply the acceptance criteria owned by each change.

## Bootstrap maintenance

- Keep @astrojs/check 0.9.10 and the @astrojs/language-server 2.16.16 override together. With 0.9.12 and 2.17.5, Astro crashed during TSX conversion (convertToTsx was unavailable). At the next checker upgrade, trial removal of the override and regenerate the lockfile. Remove the workaround only when npm ci on the pinned Node version succeeds, npm run check reports TS2322 for a temporary Astro string assigned null, and the corrected fixture passes checking and production build. Remove the fixture and repeat the checks before merging.
- Review dependency install hooks after lockfile changes. The macOS install reports optional fsevents 2.3.3. Avoid blanket script approvals.
