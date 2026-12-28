## ADDED Requirements

### Requirement: Collection schema validation
The portfolio SHALL validate Markdown and MDX at build time.

#### Scenario: A post lacks a date or a project URL is invalid
- **WHEN** a post lacks a date or a project URL is invalid
- **THEN** validation identifies the offending entry and fails

### Requirement: Public entry selection
The portfolio SHALL return only entries with draft explicitly false.

#### Scenario: Fixtures include published, draft and unmarked entries
- **WHEN** fixtures include published, draft and unmarked entries
- **THEN** only public entries are returned with posts newest first
