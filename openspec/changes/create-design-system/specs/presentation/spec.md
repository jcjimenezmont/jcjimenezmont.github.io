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
