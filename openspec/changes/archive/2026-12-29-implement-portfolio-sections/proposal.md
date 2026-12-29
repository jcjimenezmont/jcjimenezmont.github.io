## Why

Readers should be able to move from the homepage to a biography, a complete list of public work, technical writing and an approved way to reach José Carlos Jiménez. Each URL should work on its own, including without JavaScript.

## What Changes

Approved for implementation. Production deployment remains disabled.

| Route | Proposed reader experience |
| --- | --- |
| /about/ | An editorial introduction using the approved name, role and areas of focus, with additional biography only when supplied |
| /projects/ | All published projects, including unfeatured entries, or “No projects have been published yet.” |
| /projects/[slug]/ | Project title, summary, optional tags, owner-approved narrative and verified repository or demo links when supplied |
| /blog/ | Engineering Blog with all published articles in selector order, or “No articles have been published yet.” |
| /blog/[slug]/ | Article title, publication and optional update date, optional tags and readable technical body |
| /contact/ | A short introduction and explicitly approved public destinations, with no form or data collection |

Reuse the existing header, footer, theme controls and accessible navigation. The JC. wordmark links home. Keep page-level navigation distinct from conditional homepage anchors. Link eligible previews to generated detail pages and retain the three-entry limits. Use a shared reading layout for long-form bodies.

### Owner-approved inputs

- About uses the supplied biography, Engineering Philosophy and existing focus areas.
- ClearWallet is the first featured project. Render the approved Markdown narrative and five tags with no repository, demo, application imagery or private financial information.
- Engineering Blog remains empty pending a separately approved article. Only isolated fixtures exercise article pages.
- The GitHub profile remains a homepage destination. Omit Contact and its navigation link until an additional public channel is approved. Exercise both Contact states in isolation.

## Capabilities

### New Capabilities

- `portfolio` — Static section pages, public detail routes, cross-page navigation and shared long-form reading layouts.

### Modified Capabilities

None. The existing landing, publication and presentation contracts continue to apply.

## Impact

Proposed changes are confined to static Astro routes, shared layouts and navigation, approved data, entry rendering and regression tests. No backend, form service, analytics, new dependencies or deployment. Preserve [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) and defer release work to the separate quality change.
