# landing Specification

## Purpose

Present the approved professional introduction and make published work discoverable through accessible, conditional homepage previews.

## Requirements

### Requirement: Static professional introduction
The homepage SHALL render the exact approved copy from the proposal and a working GitHub profile link in static HTML, with professional data separate from presentation.

#### Scenario: First visit without scripts
- **WHEN** a reader opens / with JavaScript disabled
- **THEN** the header shows JC., the hero shows the full name, role, single headline and introduction, the three unnumbered focus labels and descriptions appear in reading order, the “View GitHub profile” link points to https://github.com/jcjimenezmont and the navigation and skip link work

### Requirement: Conditional public previews
The homepage SHALL use only the shared public selectors and omit every ineligible section, including its heading, wrapper, navigation link and reserved spacing.

#### Scenario: Empty or hidden collections
- **WHEN** both collections are empty, contain only drafts or have no eligible entries
- **THEN** the introduction, GitHub link, focus areas and footer remain complete with no preview placeholders, invented claims or draft metadata

#### Scenario: Only one eligible section
- **WHEN** only one selector returns results, including the case of published but unfeatured projects alongside public articles
- **THEN** only the eligible preview section and its corresponding navigation anchor appear

#### Scenario: Both sections populated
- **WHEN** published and draft entries coexist with more than three eligible entries per section
- **THEN** the first three featured public projects and first three public articles appear in selector order, including date ties, with no draft or unfeatured project leakage

#### Scenario: Entries become hidden
- **WHEN** the last eligible entry of a section returns to draft and the site is rebuilt
- **THEN** its preview, metadata, section and navigation target disappear from generated HTML

### Requirement: Reachable destinations
The homepage SHALL link only to existing routes, rendered fragments and confirmed public destinations.

#### Scenario: Public entries precede detail routes
- **WHEN** an entry is eligible but no detail route exists
- **THEN** its title is readable without a dummy link, every internal href resolves in the build and no links to future listing or detail routes appear

### Requirement: Responsive and accessible presentation
The homepage SHALL preserve the approved editorial and geometric identity in both themes and remain usable with keyboard, zoom, reduced motion and disabled scripts.

#### Scenario: Narrow and enlarged screens
- **WHEN** tested at 320px, 390px, tablet and desktop widths and separately at 200% zoom
- **THEN** the name, controls, copy and long preview titles reflow without overlap, truncation or horizontal page scrolling, mobile controls retain 44px targets and decorative geometry does not obstruct content or reading order

#### Scenario: Keyboard and themes
- **WHEN** readers navigate by keyboard, choose light, dark or system, reload with an opposite system preference or block storage
- **THEN** skip navigation, menu, selector and links retain logical focus order and visible focus, the first rendered theme follows the presentation contract and no inactive controls appear without scripts

#### Scenario: Visual and browser review
- **WHEN** the static production preview is tested in Chrome, WebKit and Firefox where available
- **THEN** evidence records browser versions, viewport sizes, empty and populated results, desktop and mobile captures in both themes, reduced motion and contrast of at least 4.5:1 for normal text and 3:1 for large text and focus indicators
