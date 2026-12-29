# portfolio Specification

## Purpose

Make approved professional information and published work accessible through consistent static navigation, listings and technical reading layouts.

## Requirements

### Requirement: Approved professional information
The portfolio SHALL keep approved professional and contact data separate from presentation and expose only owner-approved public information.

#### Scenario: Biography uses confirmed copy
- **WHEN** a reader opens /about/ with the approved biography available
- **THEN** the page uses the supplied biography, Engineering Philosophy and existing focus areas, with no invented employment, accomplishments or metrics

#### Scenario: Contact approval changes
- **WHEN** public contact destinations are approved
- **THEN** /contact/ and its navigation link appear with only those approved destinations and no form, submission endpoint or tracking

#### Scenario: No approved channel
- **WHEN** no destination is approved for Contact
- **THEN** no Contact page or link is generated and no guessed contact data is emitted

### Requirement: Published routes and listings
The portfolio SHALL generate static listings and detail routes from the existing public selectors in their established order.

#### Scenario: First featured project
- **WHEN** the owner-approved ClearWallet Markdown is built
- **THEN** the homepage and project index link to /projects/clearwallet/ through the selectors and the detail has the approved narrative and tags without external product links, financial data or application imagery

#### Scenario: Both collections have public and hidden entries
- **WHEN** a clean build includes featured, unfeatured, explicitly draft and implicitly draft entries
- **THEN** /projects/ and /blog/ include all and only public entries in selector order, each title resolves to its collection's slug route, and hidden titles, summaries, links and bodies are absent from static output

#### Scenario: Empty or draft-only collection
- **WHEN** either selector returns no entries
- **THEN** its index displays the approved empty message with no sample cards, detail files or dangling links, the other collection remains independent and the corresponding homepage preview and local anchor are absent

#### Scenario: Published entry changes state
- **WHEN** a published entry is renamed without changing its slug and is later removed or returned to draft
- **THEN** the rename preserves the public URL and the next clean build after withdrawal removes the detail file, previews and listing references

#### Scenario: Details render both supported formats
- **WHEN** a published Markdown or trusted MDX detail route is opened directly
- **THEN** the complete body and return link render, projects show only supplied public URLs and articles show publication and optional update dates as semantic time elements

### Requirement: Consistent navigation
The portfolio SHALL provide consistent, keyboard-accessible navigation between generated pages and preserve conditional homepage previews.

#### Scenario: Reader follows a preview
- **WHEN** more than three entries qualify for each homepage section
- **THEN** the existing three-entry limits and selector ordering remain intact, preview titles reach their own details and each detail links back to the full index

#### Scenario: Direct navigation without JavaScript
- **WHEN** each section and published detail page is opened with scripts disabled
- **THEN** all approved text and destinations remain accessible, the wordmark returns home, primary links are consistent, current-page semantics are accurate and all internal paths and fragments resolve

### Requirement: Accessible long-form reading
The portfolio SHALL reuse the approved editorial shell and shared reading layout in light, dark and system modes.

#### Scenario: Dense technical content at narrow widths
- **WHEN** a reader encounters long headings, code, tables, lists or long URLs at 320px, 390px, tablet and desktop widths or 200% zoom
- **THEN** the page reflows without overlap or horizontal page scroll, wide blocks scroll locally by keyboard to their final character or cell and reading order remains logical

#### Scenario: Keyboard, theme and motion preferences
- **WHEN** readers navigate with the keyboard, reload in either theme, follow system preferences or block storage with reduced motion enabled
- **THEN** skip links, focus order, visible focus, menu controls and 44px mobile targets work, each page has one h1, the initial theme is correct and contrast meets 4.5:1 for normal text and 3:1 for large text and focus indicators
