## Why

Give engineering writing a consistent accessible reading environment.

## What Changes

- Build tokens, prose styles, landmarks and keyboard controls.
- Implement theme initialization and switching. Verify storage, system changes and first paint with filmstrips.
- Check both themes, reduced motion, zoom and keyboard operation on a fixture.

## Capabilities

### New Capabilities

- `presentation` — Give engineering writing a consistent accessible reading environment.

### Modified Capabilities

None.

## Impact

Reusable layouts and components only.

## Approved scope

Approved after remediation #5 with the following visual direction.

- Use a shared Astro layout, skip link, header, navigation, main landmark, footer, prose styles and a theme control. Keep navigation data and English labels in src/data/.
- Use locally hosted Geist and JetBrains Mono, a 68ch prose measure and two themes. Follow system preference until the reader selects light or dark. Use dark when no preference can be detected.
- Verify with a disposable local page. Leave homepage content, collections, routes, release metadata and publication to later changes.

Use the existing Astro 7 and Tailwind toolchain. No new npm dependencies, third-party browser requests, SVG processing, CI permission changes or deployment. [Issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) remains open for reassessment by 2027-01-04 or before SVG intake or production publication, whichever comes first.
