# WCAG 2.2 A and AA assessment

Candidate 0389e69, macOS 27.2.1, 2026-12-29. Scoped evidence only. No conformance claim. Engineering owns regression checks and fixing confirmed issues. The owner owns outstanding manual checks before activation. A pass refers only to the tested behavior.

[Browser log](browser.txt) covers Chrome for Testing 161.0.8219.4, Playwright WebKit 27.2 and Firefox 162.0.1. All five public pages plus isolated article and Contact templates ran in both themes. Browser-driven interaction checks used keyboard events and layout assertions. The [touch log](touch.txt) records Chromium emulation. The repeatable npm run quality gate ran axe-core 4.14.1 WCAG A/AA tags at 1440 and 390 CSS pixels in both themes, including expanded navigation, on all five production and six isolated build routes. Zero reported violations in 44 scans. Human review remains necessary.

| Criteria | Scope and evidence | Result and action |
| --- | --- | --- |
| 1.1.1, 1.4.5 | Brand has text. Decorative planes and link arrows hidden from assistive technology. No editorial images. | Pass inspected markup. Approved sharing metadata includes image alt text. |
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

## Owner checklist before the release decision

Native Safari, VoiceOver and physical-device behavior remain **unverified**. Safari remote automation was disabled. The WebKit and emulated touch results do not establish native coverage. No WCAG conformance claim is made.

Use the reviewed checkout with the pinned Node version, npm ci and npm run build. Start npm run preview and open its local URL in Safari. Use an owner-controlled device on a trusted network for phone testing. To test the wide reading specimen separately, run the following command and open http://127.0.0.1:4376/blog/reading-test/ in Safari. Press Return in the terminal to finish and clean up.

```sh
node --input-type=module -e 'import {serve} from "./scripts/site.mjs"; await serve(async ({name})=>{ if(name==="fixture"){console.log("Reading fixture ready"); await new Promise(done=>process.stdin.once("data",done)); process.stdin.pause()} })'
```

- [ ] **Native Safari** — Enable keyboard navigation. Tab and Shift-Tab from the skip link through the menu, links, theme control and footer. Check visible focus, Enter, Escape and focus return. Reload light, dark and system themes. Check 200% zoom, narrow reflow and reading with scripts disabled.
- [ ] **VoiceOver** — Toggle with Command-F5. Use the rotor to check landmarks, headings and links. Confirm the current page, menu state, theme names, reading order and silence for decorative graphics. On the fixture verify table headers, cells and entry into and exit from both scroll regions.
- [ ] **Physical phone** — Check portrait and landscape, both themes, reduced motion, pinch zoom and tap cancellation. Check that the menu and picker are comfortable to operate. For the wide specimen use a local isolated fixture build on a trusted test device. Pan both ways without moving the entire page. Never copy fixtures into the release artifact.
- [ ] Record revision, URL, device, OS, browser and assistive technology versions, result and any defects for each check. Reproduce, fix and retest confirmed failures before the release decision. Report remaining gaps to the owner.

Completing this list does not authorize publication. The owner must also resolve or explicitly disposition issue #6 and authorize a separate activation change.
