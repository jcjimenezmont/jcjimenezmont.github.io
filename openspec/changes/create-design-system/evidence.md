# Design system review — 2026-12-29

The 1120px shell uses a 68ch reading column, an editorial type scale, thin rules and restrained accent color. The specimen's fictional label, abstract grid drawing and sample copy belong only to the fixture. The three-way Theme select lets readers return to System. It replaces the initially proposed binary toggle.

| Full-page captures | Dark | Light |
| --- | --- | --- |
| Desktop, 1440 × 900 viewport | [Dark](screenshots/desktop-dark.png) | [Light](screenshots/desktop-light.png) |
| Mobile, 390 × 900 viewport | [Dark](screenshots/mobile-dark.png) | [Light](screenshots/mobile-light.png) |

## Browser evidence

Headless Chrome 159.0.8154.113 on macOS, automated with temporary Playwright Core tooling against the production preview. Mobile is viewport emulation. No physical-device, screen reader or cross-browser testing.

- At 1280 × 900, captured Chrome screencasts in fresh contexts for each combination below. Compared first and final rendered frames against the requested background and primary text. All passed. Empty browser canvases before navigation were independently identified as #121212 or #ffffff.
- Tested live system changes, invalid values, blocked reads and writes, explicit choices across reloads, clearing storage via System and dark fallback with preference detection disabled. No page errors or third-party requests.
- At 390px, Tab reached the skip link, brand and menu with visible focus. Enter and Space opened navigation, Escape restored menu focus and activating a link closed navigation at the target. Verified Theme by accessible name, keyboard type-ahead and selection. Exercised button hover, pressed outline and disabled state.
- With scripts off at 320px in both themes, navigation remained visible, skip activation focused main and the theme selector stayed hidden. No page overflow at 320px or 640px with 200% CSS zoom. Reduced-motion emulation reported no active animations. Inline links use underlines.
- Both variable Latin WOFF2 files loaded locally. Unmodified files from @fontsource-variable/geist and @fontsource-variable/jetbrains-mono 6.0.1 are bundled with their respective SIL OFL 1.1 copyright notices and licenses in public/fonts/. No SVG or new project dependency.

| System | Empty | Opposite saved | Invalid | Storage blocked |
| --- | --- | --- | --- | --- |
| Dark | Dark | Light | Dark | Dark |
| Light | Light | Dark | Light | Light |

Contrast ratios calculated from the specified sRGB colors. Accent also serves as focus color.

| Theme and background | Primary | Muted | Accent |
| --- | ---: | ---: | ---: |
| Dark page | 16.94 | 7.78 | 10.99 |
| Dark surface | 15.31 | 7.04 | 9.93 |
| Light page | 15.46 | 5.96 | 6.50 |
| Light surface | 16.37 | 6.31 | 6.88 |

## Reproduction and cleanup

On Node 24.24.0, copy tests/showcase/index.astro.fixture to src/pages/showcase.astro in a clean checkout. Run npm run build and npm run preview, then visit /showcase/. Stop preview and remove only the temporary copy before rebuilding.

Lint, format:check, Astro check and static build passed with the showcase (one page) and after removal (zero pages, no HTML or showcase assets in dist). Astro reported zero errors, warnings or hints. Strict validation passed for create-design-system and all eight OpenSpec items. Deployment remains disabled. Await visual approval before merge or archive.
