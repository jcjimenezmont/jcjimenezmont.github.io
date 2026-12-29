# Portfolio architecture and delivery order

The profile at jcjimenezmont/jcjimenezmont stays independent. These review documents currently reside in the profile checkout. Transfer them to the portfolio repository before implementing there. Preserve the profile README and remote. Only jcjimenezmont/jcjimenezmont.github.io owns source, workflows and Pages settings.

Astro generates dist/ for https://jcjimenezmont.github.io/. Set site to that URL and retain the default root base. Use ordinary root-relative links and resolve absolute metadata against site. No prefix helpers, routing adapter, client framework, CMS or backend.

## Roadmap

Each linked directory contains its proposal, design, acceptance scenarios and unchecked tasks. Sequence indicates delivery order. Each change can be reviewed and verified independently.

1. [bootstrap-astro](changes/archive/2026-12-28-bootstrap-astro/proposal.md) establishes the static toolchain and directories.
2. [setup-ci-cd](changes/archive/2026-12-28-setup-ci-cd/proposal.md) automates checks, dependency updates and gated artifact delivery. Exercise the pipeline without publishing an unfinished site.
3. [create-design-system](changes/archive/2026-12-29-create-design-system/proposal.md) owns shared layouts, theme behavior and accessible primitives.
4. [setup-content-collections](changes/archive/2026-12-29-setup-content-collections/proposal.md) owns schemas and the shared publication filter.
5. [implement-homepage](changes/archive/2026-12-29-implement-homepage/proposal.md) combines the shell and public entries on the landing page.
6. [implement-portfolio-sections](changes/archive/2026-12-29-implement-portfolio-sections/proposal.md) adds About, Projects, Engineering Blog, Contact and published detail routes.
7. [enhance-seo-and-quality](changes/archive/2026-12-29-enhance-seo-and-quality/proposal.md) adds metadata, feeds and site-wide release checks. Publication requires separate approval and verification at the root.

## Data flow

Store navigation and approved page copy in src/data/. Load blog and project Markdown or trusted MDX from src/content/ through src/content.config.ts. Shared selectors in src/lib/ feed static pages, sitemap and RSS. Render using src/layouts/, src/components/ and src/styles/. Keep public/ for directly served assets only. Drafts in a public repository remain readable in source.

Keep CI separate from deployment. Build once per revision and publish only its checked artifact. Rebuild on content edits. Restore a known good revision through the same checks if a release fails.
