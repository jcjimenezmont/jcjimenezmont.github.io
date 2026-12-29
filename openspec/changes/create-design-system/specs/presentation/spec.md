## ADDED Requirements

### Requirement: Theme selection and first paint
The portfolio SHALL honor an explicit persisted theme ahead of system preference and avoid an incorrect first paint.

#### Scenario: Light and dark system settings, opposite saved choices and blocked storage are tested on cold reload
- **WHEN** light and dark system settings, opposite saved choices and blocked storage are tested on cold reload
- **THEN** first visible frames match the effective theme, saved choices persist when storage works and unavailable storage falls back safely

### Requirement: Accessible shell without JavaScript
The portfolio SHALL keep semantic navigation and text usable without JavaScript.

#### Scenario: A keyboard user visits the shell at 320 CSS pixels with scripts disabled
- **WHEN** a keyboard user visits the shell at 320 CSS pixels with scripts disabled
- **THEN** skip navigation works, focus is visible, text fits and no inactive switch is shown

#### Scenario: Reader navigates without scripts
- **WHEN** a reader follows the skip link and tabs through navigation
- **THEN** focus moves to the single main landmark, navigation remains operable and the page has a header, named navigation and footer

### Requirement: Theme control and fallback
The enhanced shell SHALL expose a keyboard-operable theme button and preserve reading when storage fails.

#### Scenario: Preference changes during reading
- **WHEN** system preference changes with no valid saved or in-memory choice
- **THEN** the theme follows the system and defaults to dark if detection is unavailable

#### Scenario: Reader overrides the system
- **WHEN** the reader uses Enter or Space to toggle the theme
- **THEN** the button reports the current state, the choice survives system changes and a failed storage write does not interrupt the session in the current document

### Requirement: Readable shared styles
The layout SHALL use shared Tailwind tokens and preserve readable prose, visible focus and keyboard access in both themes.

#### Scenario: Contrast and motion
- **WHEN** both themes are measured and reduced motion is enabled
- **THEN** normal text reaches 4.5:1 contrast, large text and focus indicators reach 3:1 against adjacent surfaces, links have a non-color cue and nonessential motion is disabled

#### Scenario: Narrow and enlarged layouts
- **WHEN** the fixture is viewed at 320 CSS pixels and separately at 200% zoom
- **THEN** text and controls remain visible without overlap or page-level horizontal scrolling and wide code remains accessible within its own scroll area
