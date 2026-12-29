## Why

Readers should be able to move from the homepage to a biography, a complete list of public work, technical writing and an approved way to reach José Carlos Jiménez. Each URL should work on its own, including without JavaScript.

## What Changes

Proposal for owner review. No implementation or publication is authorized by this document.

| Route | Proposed reader experience |
| --- | --- |
| /about/ | An editorial introduction using the approved name, role and areas of focus, with additional biography only when supplied |
| /projects/ | All published projects, including unfeatured entries, or “No projects have been published yet.” |
| /projects/[slug]/ | Project title, summary, optional tags, owner-approved narrative and verified repository or demo links when supplied |
| /blog/ | Engineering Blog with all published articles in selector order, or “No articles have been published yet.” |
| /blog/[slug]/ | Article title, publication and optional update date, optional tags and readable technical body |
| /contact/ | A short introduction and explicitly approved public destinations, with no form or data collection |

Reuse the existing header, footer, theme controls and accessible navigation. The JC. wordmark links home. Keep page-level navigation distinct from conditional homepage anchors. Link eligible previews to generated detail pages and retain the three-entry limits. Use a shared reading layout for long-form bodies.

### Owner input requested

| Area | Material needed |
| --- | --- |
| About | Confirm reuse of the homepage introduction and focus descriptions, or supply a short approved biography. Include employment or outcomes only if explicitly cleared for public use. |
| Contact | Confirm whether the [existing GitHub profile](https://github.com/jcjimenezmont) should be the sole public destination here. Supply exact labels and URLs for any additional channels, plus any preferred contact wording. A profile link makes no promise of direct messaging. |
| Projects | When ready, supply each public title, stable slug, summary, narrative, optional tags and verified public links. Identify featured entries and explicitly approve publication. |
| Engineering Blog | When ready, supply each title, stable slug, summary, article body, publication date, optional update date and tags. Explicitly approve publication. |

Projects and articles are optional at launch. No sample work will fill the listings. Until a contact destination is approved, omit the Contact route and its navigation link. Never commit private contact details or confidential source material, even in drafts.

## Capabilities

### New Capabilities

- `portfolio` — Static section pages, public detail routes, cross-page navigation and shared long-form reading layouts.

### Modified Capabilities

None. The existing landing, publication and presentation contracts continue to apply.

## Impact

Proposed changes are confined to static Astro routes, shared layouts and navigation, approved data, entry rendering and regression tests. No backend, form service, analytics, new dependencies or deployment. Preserve [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) and defer release work to the separate quality change.
