## ADDED Requirements

### Requirement: Static homepage previews
The portfolio SHALL render approved introductory copy and public previews as static HTML.

#### Scenario: JavaScript is disabled and published and draft entries coexist
- **WHEN** JavaScript is disabled and published and draft entries coexist
- **THEN** readers can navigate the page and no draft title or link appears

### Requirement: Empty homepage collections
The portfolio SHALL handle missing public entries honestly.

#### Scenario: Both collections are empty
- **WHEN** both collections are empty
- **THEN** the introduction remains usable without invented work or broken links
