# publication Specification

## Purpose

Keep portfolio content typed and give every consumer a consistent, deterministic view of explicitly published projects and engineering articles.

## Requirements

### Requirement: Typed collection validation
The portfolio SHALL validate Markdown and trusted MDX projects and articles against typed schemas before public selection, including when no page consumes them.

#### Scenario: Valid inputs in both formats
- **WHEN** each collection receives valid .md and .mdx entries
- **THEN** both formats expose the same inferred metadata contract within that collection and their bodies can render in an isolated test build

#### Scenario: Invalid metadata
- **WHEN** a draft or public entry has a blank title or summary, unknown field, malformed tags, missing or impossible article date, invalid project URL or invalid draft type
- **THEN** validation fails with the source path and field name

#### Scenario: Article updates
- **WHEN** an article supplies an updatedAt date
- **THEN** it must be a real date on or after publishedAt and does not change ordering

### Requirement: Stable public identity
The portfolio SHALL preserve an explicit lowercase ASCII kebab-case slug as the public identifier and reject collisions within each collection.

#### Scenario: A file moves or a title changes
- **WHEN** the slug is unchanged
- **THEN** public lookup returns the same ID across builds

#### Scenario: Slug errors
- **WHEN** a slug is missing or malformed or two sources in one collection share it, including across formats or visibility states
- **THEN** validation fails before overwrite and collision errors identify both paths

### Requirement: Public entry selection
Shared typed selectors SHALL apply the same publication rule to lists and lookups without depending on presentation or wall-clock time.

#### Scenario: Mixed visibility and empty input
- **WHEN** entries include true, omitted and false draft flags
- **THEN** only explicit false is public regardless of date, hidden lookups match missing lookups and empty or fully hidden collections return empty lists

#### Scenario: Featured selection
- **WHEN** published and draft entries have featured true and other entries omit the flag
- **THEN** only explicitly featured public entries appear, in publication order

#### Scenario: Ordering is reproducible
- **WHEN** inputs are shuffled, including equal article dates
- **THEN** articles sort by publication date descending then slug ascending, projects sort by slug ascending and source arrays remain unchanged

### Requirement: Automated regression checks
The portfolio SHALL exercise validation and selectors automatically in local and CI checks.

#### Scenario: Invalid fixture followed by a clean build
- **WHEN** an isolated invalid fixture fails as expected and the suite finishes
- **THEN** no fixture remains in the production collections or output and a clean build succeeds

### Requirement: First approved engineering article

The site SHALL present Beyond Infrastructure at /blog/beyond-infrastructure/ with the approved body, one metadata title and a link on the first ClearWallet mention.

#### Scenario: First published entry

- **WHEN** this increment builds with the featured non-draft entry dated 2026-12-30
- **THEN** the homepage and blog link to the article, the six-page sitemap includes its canonical URL once and RSS contains its sole item
- **AND** the editorial date has no effect on deployment authorization
