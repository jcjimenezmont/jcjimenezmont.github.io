## ADDED Requirements

### Requirement: Published routes and listings
The portfolio SHALL exclude drafts from listings and generated paths.

#### Scenario: A previously published entry becomes a draft and a clean build runs
- **WHEN** a previously published entry becomes a draft and a clean build runs
- **THEN** its listing links and detail HTML disappear while published links resolve

### Requirement: Direct navigation without JavaScript
The portfolio SHALL support direct navigation and reading without scripts.

#### Scenario: Each section and published detail page is opened with JavaScript disabled
- **WHEN** each section and published detail page is opened with JavaScript disabled
- **THEN** keyboard navigation works and all approved content is available
