# Editing portfolio content

Use Markdown (.md) by default. Choose MDX (.mdx) only for trusted entries that need components. Review imports, dependencies, expressions and component behavior before running any build, even for drafts. MDX can execute during a build. Never build untrusted MDX. Keep SVG out of this workflow under [issue #6](https://github.com/jcjimenezmont/jcjimenezmont.github.io/issues/6).

**Drafts committed to this public repository are readable through GitHub and its history.** Never commit secrets, private contact data, employer material or unconfirmed claims. Confirm each project link is public and appropriate before including it.

## Frontmatter

Put engineering articles in `src/content/blog/` and projects in `src/content/projects/`. Both formats follow the [same strict schemas](../src/lib/schemas.ts). Drafts must validate. Unknown keys fail validation.

| Field                      | Contract                                                                                                                            |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `title`, `summary`         | Required nonempty strings after trimming                                                                                            |
| `slug`                     | Required lowercase ASCII letters or digits separated by single hyphens. Unique across all files in one collection, including drafts |
| `draft`                    | Boolean, defaults to true. Only explicit `false` publishes                                                                          |
| `featured`                 | Boolean, defaults to false. Never overrides draft                                                                                   |
| `tags`                     | Optional list of nonempty strings, unique after trimming, case-sensitive. Defaults to an empty list                                 |
| `publishedAt`              | Required for articles only. Quote the calendar date in YYYY-MM-DD format                                                            |
| `updatedAt`                | Optional for articles only. Same format, on or after publication                                                                    |
| `repositoryUrl`, `demoUrl` | Projects only. Each is optional and must be an absolute HTTPS URL with a host and no credentials                                    |

Dates do not schedule publication. An article dated in the future with `draft: false` is immediately eligible. Keep the slug unchanged across title edits and file moves. Review URL migration before changing an already published slug.

## Public API

Import `articles` or `projects` from `src/lib/content.ts`. Each exposes three asynchronous methods returning typed Astro entries suitable for rendering.

- `published()` returns all published entries. Articles sort newest first by publication date, then ascending ASCII slug. Projects sort by ascending ASCII slug.
- `featured()` returns only featured published entries in the same order.
- `bySlug(slug)` returns one published entry or `undefined` for missing and hidden entries.

Use `entry.data.slug` for public routes. Astro's internal `entry.id` includes the source extension to preserve same-stem files during validation. Never use that internal key in URLs. Use the shared selectors for future pages, feeds and route generation.

Run `npm run test:content` for the Node tests and temporary Astro builds. The test project uses its own generated neutral sources and output. Run `npm run check` and `npm run build` to validate the actual repository collections.
