# WCAG 2.2 A and AA assessment

Candidate 7044875, macOS 27.2.1, 2026-12-29. Scoped evidence only. No conformance claim. Engineering owns regression checks and fixing confirmed issues. The owner owns outstanding manual checks before activation. A pass refers only to the tested behavior.

[Browser log](browser.txt) covers Chrome for Testing 161.0.8219.4, Playwright WebKit 27.2 and Firefox 162.0.1. All five public pages plus isolated article and Contact templates ran in both themes. Browser-driven interaction checks used keyboard events and layout assertions. The [touch log](touch.txt) records Chromium emulation. The repeatable npm run quality gate ran axe-core 4.14.1 WCAG A/AA tags at 1440 and 390 CSS pixels in both themes, including expanded navigation, on all five production and six isolated build routes. Zero reported violations in 44 scans. Human review remains necessary.

| Criteria | Scope and evidence | Result and action |
| --- | --- | --- |
| 1.1.1, 1.4.5 | Brand has text. Decorative planes and link arrows hidden from assistive technology. No editorial images. | Pass inspected markup. Review imagery again before inclusion. |
| 1.2.1–1.2.5, 1.4.2 | No prerecorded, live or autoplay media | N/A |
| 1.3.1–1.3.3, 2.4.6 | One h1, landmarks, heading hierarchy, table markup, source order and visible labels, axe and DOM inspection | Structural checks passed. Spoken order and header associations unverified. Owner checks below. |
| 1.3.4, 1.4.4, 1.4.10, 1.4.12 | 320, 390, 768 and 1440px, CSS zoom 200% at 640px, no horizontal page overflow. At 320px applied 1.5 line height, .12em letter spacing, .16em word spacing and 2em paragraph spacing. | Pass geometry. Native browser zoom, orientation and visual clipping review outstanding. |
| 1.3.5, 3.3.1–3.3.4, 3.3.7–3.3.8 | No personal data inputs, submission, verification or login | N/A |
| 1.4.1, 1.4.3, 1.4.11 | Arrows and text distinguish destinations. Worst primary, muted and accent contrast on page or surface by relative luminance is 15.31, 7.04, 9.93 in dark and 15.46, 5.96, 6.50 in light. Axe plus 3px focus outline inspection. | Tested pairs exceed 4.5 for normal text and 3 for large text and meaningful controls. Review native controls and all focus states manually. |
| 1.4.13, 2.1.4, 2.2.1–2.2.2, 2.3.1 | No hover-only overlays, character shortcuts, timers, moving or flashing content. Reduced-motion run found no animations. | No applicable hazard |
| 2.1.1–2.1.2, 2.4.1, 2.4.3, 2.4.7, 2.4.11 | Skip to main with scripts off, menu Enter, Tab or WebKit Alt+Tab, visible link focus, Escape returns focus, arrow scrolling of named code/table regions | Pass sampled paths. Check complete focus sequence and obscuration manually. |
| 2.4.2, 2.4.4–2.4.5, 3.2.3–3.2.4 | Unique titles, consistent links, global navigation, lists and homepage previews, reachable case study | Pass sampled structure. Verify link names with VoiceOver. |
| 2.5.1–2.5.4, 2.5.7–2.5.8 | Native controls, no custom dragging or motion input. Header controls and expanded links at least 44 × 44px. Emulated swipes reach both ends of code and table at 320 and 390px with zero page scroll horizontally. | Pass emulation and name checks. Physical pointer cancellation unverified. |
| 3.1.1–3.1.2, 3.2.1–3.2.2, 4.1.2 | English document, native theme select, menu expanded state, explicit theme survives reload, system follows OS, blocked storage fallback works and no-script links remain visible. | Pass tested DOM and interactions. Spoken names and changes unverified. |
| 3.2.6, 4.1.3 | No repeated help widget or dynamic status messages | N/A |

## Owner checklist before activation

Record device, OS, Safari and VoiceOver versions, URL, theme, expected and actual behavior and reproducible failures. Safari WebDriver refused a session because remote automation was disabled. Settings were left unchanged. No physical device or interactive screen reader was available.

1. In native Safari use keyboard navigation through skip, wordmark, menu, theme, content and footer. Reverse direction and close with Escape. Check focus remains visible and unobscured. Try system, dark and light, reload and repeat with scripts off.
2. With VoiceOver use the rotor for landmarks, headings and links. Confirm titles, navigation names, current page, expanded state, theme choice, reading order, link purpose and silence for decoration. Read the case study and isolated technical fixture. Navigate table headers and cells and enter and exit code regions.
3. At native 200% zoom and narrow reflow inspect text spacing, focus and clipping. On a physical phone rotate, tap and cancel gestures, pan wide content both ways and verify page position. Repeat with reduced motion and both themes. Report issues to engineering and retest fixes before sign-off.
