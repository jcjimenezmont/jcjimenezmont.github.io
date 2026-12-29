## Why

Introduce José Carlos Jiménez and his engineering focus at the root of the portfolio. Make the page useful from the first visit, even before any projects or articles are published.

## What Changes

Implementation approved with the following editorial refinements.

1. Reuse the approved editorial layout, type, colors and geometric visual language. Pair the professional introduction with a decorative CSS grid study and a visible [GitHub profile link](https://github.com/jcjimenezmont).
2. Present three engineering focus areas as a compact editorial list.
3. Show featured projects and recent engineering articles independently when the public selectors return eligible entries. Omit empty sections and their navigation links. Limit each preview to three entries.
4. Keep copy and destinations in src/data/ and consume them through the shared Astro shell. Validate static output and both themes in real browser engines.

### Approved initial copy

| Element | Text |
| --- | --- |
| Profile link | View GitHub profile |
| Header wordmark | JC. |
| Name | José Carlos Jiménez |
| Professional title | Site Reliability Engineer |
| Headline | Engineering reliability. |
| Introduction | I build and operate reliable systems, focusing on cloud infrastructure, platform engineering, observability and automation. |
| Reliability Engineering | Observability, service-level objectives and operational resilience. |
| Platform & Cloud | Kubernetes, infrastructure as code and cloud-native platforms. |
| Automation | GitOps, continuous delivery and repeatable engineering workflows. |

## Capabilities

### New Capabilities

- `landing` — A responsive, accessible static homepage with approved copy and conditional public previews.

### Modified Capabilities

None. Reuse the existing presentation and publication contracts.

## Impact

Only the root homepage, its data, necessary components and tests are in scope. No invented work, articles, accomplishments, numbers or additional professional claims. No section or detail routes, external visual assets, SVG, new dependencies or production deployment. [Issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6) remains open with reassessment due by 2027-01-04 or before SVG intake or production publication, whichever comes first.
