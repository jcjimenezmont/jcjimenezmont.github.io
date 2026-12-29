# Homepage review — 2026-12-29

The [homepage](../../../../src/pages/index.astro) uses the shared shell, the JC. wordmark, the [approved copy](../../../../src/data/home.ts) and an aria-hidden CSS grid study. The focus descriptions form an unnumbered editorial list. Only the root page is implemented.

## Full-page screenshots

Chrome captures use 1440 × 900 and 390 × 844 CSS pixel viewports. The first row shows the actual static build. The second uses a separate build containing neutral test labels and an example.org URL to exercise linked and unlinked titles. Those entries are never installed in the portfolio collections.

| Build | Desktop dark | Desktop light | Mobile dark | Mobile light |
| --- | --- | --- | --- | --- |
| Actual empty collections | [Dark](screenshots/empty-desktop-dark.png) | [Light](screenshots/empty-desktop-light.png) | [Dark](screenshots/empty-mobile-dark.png) | [Light](screenshots/empty-mobile-light.png) |
| Populated test only | [Dark](screenshots/populated-desktop-dark.png) | [Light](screenshots/populated-desktop-light.png) | [Dark](screenshots/populated-mobile-dark.png) | [Light](screenshots/populated-mobile-light.png) |

## Static acceptance tests

The [isolated homepage test](../../../../tests/content/homepage.test.mjs) runs under npm run test:content. It builds empty, draft-only, unfeatured, article-only, project-only, fully populated and returned-to-draft states. Each build checks the copy, single headline, GitHub destination, fragment targets, section visibility and navigation. The populated run checks selector order including date ties, three-entry limits, plain titles, linked project titles and article dates. Projects prefer a repository URL over a demo URL. Articles have no internal destination yet. Reverting the entries removes their previews, metadata and anchors.

## Browser verification

Playwright used temporary tools outside the repository. Chrome 159.0.8154.113, WebKit 27.2 and Firefox 162.0.1 passed both states in both themes at 320, 390, 768 and 1440 CSS pixels and at 640px with 200% CSS zoom. Long unbroken titles were injected in the test browser after capture. No page overflow or hero overlap was detected. No script errors or off-origin page requests were recorded.

- At 320px, Enter and Space opened navigation, Escape returned focus, and following a link closed the menu. WebKit used macOS Option-Tab for link traversal. Header, profile, linked preview and footer targets measured at least 44 × 44. Script-free checks verified visible links, hidden selector, skip-to-main focus and reflow.
- Both explicit preferences survived reload against the opposite system preference. System restored preference tracking. Chrome additionally checked mobile and desktop tab order and 3px focus outlines, live system changes and first and last rendered frames of the real homepage across light and dark systems with empty, opposite, invalid and blocked storage. All eight frame checks passed.
- Reduced-motion emulation showed no active animations. Links in the body retained visible underlines. Calculated minimum sRGB contrast across page and surface backgrounds was 15.31:1 for primary text, 5.96:1 for muted text and 6.50:1 for accent text and focus.
- Mobile widths and zoom were emulated. Physical devices, native Safari and screen readers remain for final accessibility review.

## Quality gates and isolation

Node 24.24.0 passed clean npm ci with unchanged lockfile, lint, formatting, Astro check with zero diagnostics, seven content tests, production build, node .github/check-homepage.mjs and strict OpenSpec validation for implement-homepage and all eight items. Empty collection notices are expected.

Only .gitkeep files remain under src/content. The final dist contains one HTML page, generated CSS, existing font files and licenses, and .gitkeep. No test markers, test URL, SVG or other routes were found. No dependency, workflow or deployment changes. [Issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) remains open. Visual and implementation review approved.

## Closure verification

The hero now reads “View GitHub profile” and the focus list has no decorative numbers. All eight captures were refreshed after these changes. The same three browser engines passed both content states and themes again, including keyboard, script-free navigation and reflow checks. Chrome passed all eight first-paint cases. All local gates above passed again with one static page. The isolated test also checks the profile label.
