## Context

Follow the [architecture](../../../architecture.md), [presentation contract](../../../specs/presentation/spec.md), [publication contract](../../../specs/publication/spec.md) and [selector guide](../../../../docs/content.md). Both collections are currently empty. The page must read as complete in that state.

## Goals / Non-Goals

Render the root page as static HTML. Keep professional copy, labels, navigation data and the profile URL in src/data/. Templates receive data and handle layout. Leave listing and detail routes to implement-portfolio-sections. No activation of Pages or changes to workflow privileges.

## Decisions

### First view

Use the shared 1120px shell. Use the compact JC. wordmark linked to the top. Show the full name prominently in the hero, the professional title as a restrained mono label and the supplied headline as the single h1. Follow with the introduction and a clearly labeled GitHub link. Keep the profile link visible without opening the mobile menu.

On desktop, place an abstract CSS grid composition beside the text, using the approved showcase geometry and semantic colors. Keep decorative elements out of the accessibility tree. On narrow screens stack the copy and link before the smaller composition. Preserve the existing type scale, spacing, 68ch prose measure, rules and light, dark and system controls. Allow the longer name and controls to wrap without overlap. No animation or script dependency for layout.

### Page flow

Use three unnumbered focus labels and descriptions in the supplied order under Engineering focus. Separate them with typography and rules. Avoid decorative cards or unsupported explanatory claims. Follow with Featured projects and Recent engineering articles when available, then the shared footer. When both collections are empty the footer directly follows the focus area.

### Selection and links

At build time take the first three results of `projects.featured()` and `articles.published()` independently. Preserve selector order. Never substitute unfeatured projects, apply a clock filter or read raw collections. Use the same selected arrays for section visibility and fragment navigation.

Show title and summary, plus semantic publication dates for articles. Use plain headings when a destination is unavailable. ContentCard takes an optional href. Prefer the repository URL, then the demo URL. Without either destination render a plain h3 with no link styling or arrow. Allow only confirmed public project repository or demo URLs. Do not construct internal detail links from slugs until those pages exist. No empty hrefs, dummy anchors, disabled links or “view all” links to future pages. Check all internal destinations against actual generated files and fragment IDs.

## Risks / Trade-offs

The three-entry limit keeps the first page concise and can be reviewed independently of selector ordering. Use isolated temporary neutral fixtures to exercise populated states. Keep them out of source collections and production output. Review first paint, long text and navigation with the real name. Record physical-device or screen-reader gaps for the final accessibility review.
