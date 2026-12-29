## Context

Follow the [architecture](../../../architecture.md), [landing](../../../specs/landing/spec.md), [presentation](../../../specs/presentation/spec.md) and [publication](../../../specs/publication/spec.md) contracts. The approved initial release of these sections includes ClearWallet and no articles or contact channels.

## Goals / Non-Goals

Extend the approved typography, geometry, palettes and responsive shell to static pages. Keep the homepage hero and CSS illustration intact. Do not introduce a client router, backend, forms, external scripts, tracking, package changes or deployment permissions. Metadata automation, sitemap and feeds belong to enhance-seo-and-quality.

## Decisions

### Editorial data and navigation

Reuse approved identity and focus data from src/data/ without duplicating text in templates. Store owner-reviewed biography, contact destinations, empty-state copy, page titles and navigation labels alongside it. Keep long-form work in src/content/projects/ and src/content/blog/. Follow the [authoring guide](../../../../docs/content.md). Review every MDX import and expression before building, including drafts. Prefer Markdown.

Derive the shared primary navigation from a single list of generated routes. Use the same order on desktop and mobile, link JC. to / with an accessible home label and mark only an exact current page with aria-current="page". Detail pages link back to their parent index. Keep homepage section anchors local and conditional. Use separate accessible names for primary and local navigation. An empty index is still a valid route. No link may target a missing page, fragment or unapproved contact channel.

### Static paths and visibility

Use projects.published() and articles.published() for both indexes and Astro getStaticPaths. Pass the selected record as a page prop and use entry.data.slug as the route segment. Never derive paths from filenames. Reuse a single path builder for indexes, preview titles and detail links. Rendering an entry must not require a repository or demo link. Keep external links clearly labeled on project details.

Preserve article publication order with slug ties, ascending project slugs, and the existing featured and recent homepage limits. Do not refilter by date. Empty and draft-only collections yield an honest index message and zero detail paths. Clean builds must remove stale detail HTML after unpublishing or deleting an entry. Drafts are still readable in public repository history.

### Reusable reading layout

Compose the shared Astro shell with an article header, metadata, optional tags, a semantic body slot and a return link. Use one h1 per page, start body sections at h2 and expose dates with time and datetime. Keep project links and article metadata in their respective page data. Render reviewed Markdown and MDX with the existing pipeline.

Keep the 1120px shell and approximately 68ch prose measure. Preserve the existing heading scale, mono accents and rules. Test code samples, tables, lists, quotations, links and long identifiers. Make wide blocks independently keyboard-scrollable with visible focus and contextual labels. Keep line endings and table cells reachable without horizontal page scroll. Both themes, system preference, reduced motion and script-free access remain supported.

## Risks / Trade-offs

- A public profile is not automatically a contact channel. Require an additional owner-approved destination for Contact and never infer an email address, employer or availability.
- Separate section navigation from conditional homepage fragments in the tests. Validate all links with a clean output crawl, including direct loads and back links.
- Use only isolated neutral fixtures. No SVG additions or untrusted SVG processing. Review external assets before inclusion. Keep CI read-only with timeouts and no unnecessary secrets. Monitor compatible upstream releases. Reassess the six inherited and direct entries in [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) by 2027-01-04 or before SVG intake or production publication, whichever comes first.
