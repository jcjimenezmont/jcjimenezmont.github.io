## ADDED Requirements

### Requirement: Metadata and publication boundaries
The portfolio SHALL emit unique titles, descriptions, absolute canonicals, sitemap and RSS without draft exposure.

#### Scenario: A clean build includes draft and unmarked entries
- **WHEN** a clean build includes draft and unmarked entries
- **THEN** the output crawl finds no draft routes, listing references, sitemap URLs or feed items and published URLs resolve

### Requirement: Automated and manual accessibility checks
The portfolio SHALL meet WCAG 2.2 AA with automated and manual validation.

#### Scenario: Each page template is audited in both themes
- **WHEN** each page template is audited in both themes
- **THEN** automated violations are resolved and documented manual keyboard, screen reader, zoom, contrast, responsive and no-script checks pass

### Requirement: Mobile performance threshold
The portfolio SHALL score at least 90 for mobile Lighthouse performance on each representative page.

#### Scenario: Home and a published article each receive three cold runs on the same production build
- **WHEN** home and a published article each receive three cold runs on the same production build
- **THEN** each page’s median is at least 90 and all raw reports are retained
