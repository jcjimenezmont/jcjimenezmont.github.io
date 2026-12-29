import test from "node:test";
import assert from "node:assert/strict";
import { articleSchema, projectSchema } from "../../src/lib/schemas.ts";
import { published, featured, bySlug } from "../../src/lib/publication.ts";

const base = { title: " Fixture ", summary: " Test ", slug: "sample-1" };
const date = "2024-02-29";

test("both schemas trim metadata and default to unpublished, unfeatured and untagged", () => {
  for (const [schema, extra] of [
    [projectSchema, {}],
    [articleSchema, { publishedAt: date }],
  ]) {
    const input = { ...base, ...extra };
    assert.deepEqual(schema.parse(input), {
      ...input,
      title: "Fixture",
      summary: "Test",
      draft: true,
      featured: false,
      tags: [],
    });
    assert.deepEqual(schema.parse({ ...input, tags: [" A ", "B"] }).tags, [
      "A",
      "B",
    ]);
    for (const [field, values] of Object.entries({
      title: [undefined, " ", 42],
      summary: [undefined, "", false],
      slug: [
        undefined,
        "",
        "Two",
        "a/b",
        "a--b",
        "-x",
        "x-",
        "x y",
        " x",
        "x_1",
      ],
      draft: [null, "false", 0],
      featured: ["true", null, 1],
      tags: ["tag", [42], [" "], ["a", " a "]],
    })) {
      for (const value of values) {
        const result = schema.safeParse({ ...input, [field]: value });
        assert.equal(
          result.success,
          false,
          field + " " + JSON.stringify(value),
        );
        assert.equal(result.error.issues[0].path[0], field);
      }
    }
    assert(!schema.safeParse({ ...input, typo: true }).success);
  }
});

test("article calendar dates and update chronology", () => {
  const input = { ...base, publishedAt: date };
  for (const value of [
    undefined,
    "2023-02-29",
    "2024-04-31",
    "2024-2-01",
    "2024-01-01T00:00:00Z",
    new Date(),
    null,
  ]) {
    assert(!articleSchema.safeParse({ ...input, publishedAt: value }).success);
  }
  for (const updatedAt of [date, "2025-01-01"])
    assert(articleSchema.safeParse({ ...input, updatedAt }).success);
  for (const updatedAt of ["2024-02-28", "2024-02-30", null]) {
    const result = articleSchema.safeParse({ ...input, updatedAt });
    assert(!result.success);
    assert.equal(result.error.issues[0].path[0], "updatedAt");
  }
  assert(
    !articleSchema.safeParse({ ...input, demoUrl: "https://example.org" })
      .success,
  );
});

test("project links are optional, absolute HTTPS and credential-free", () => {
  for (const key of ["demoUrl", "repositoryUrl"]) {
    assert(
      projectSchema.safeParse({
        ...base,
        [key]: "https://example.org/path?q=1",
      }).success,
    );
    for (const value of [
      "",
      "/path",
      "http://example.org",
      "https:example.org",
      "https:///example.org",
      "https://",
      "https://a:b@example.org",
      "https://a@example.org",
      "javascript:void(0)",
      null,
    ]) {
      assert(
        !projectSchema.safeParse({ ...base, [key]: value }).success,
        String(value),
      );
    }
  }
  assert(!projectSchema.safeParse({ ...base, publishedAt: date }).success);
});

const slugs = (entries) => entries.map((e) => e.data.slug);
test("published selection excludes hidden entries, even when featured", () => {
  const entry = (slug, extra) => ({
    data: projectSchema.parse({ ...base, slug, ...extra }),
  });
  const entries = Object.freeze([
    entry("z", { draft: false, featured: true }),
    entry("default", { featured: true }),
    entry("draft", { draft: true, featured: true }),
    entry("a", { draft: false }),
  ]);
  assert.deepEqual(slugs(published(entries)), ["a", "z"]);
  assert.deepEqual(slugs(featured(entries)), ["z"]);
  assert.equal(bySlug(entries, "z"), entries[0]);
  for (const slug of ["missing", "draft", "default"])
    assert.equal(bySlug(entries, slug), undefined);
  for (const values of [[], entries.slice(1, 3)]) {
    assert.deepEqual(published(values), []);
    assert.deepEqual(featured(values), []);
  }
});

test("future articles are immediately public, with date ties ordered by ASCII slug", () => {
  const entry = (slug, publishedAt) => ({
    data: articleSchema.parse({
      ...base,
      slug,
      publishedAt,
      draft: false,
      featured: true,
    }),
  });
  const entries = [
    entry("b", date),
    entry("z", "2099-01-01"),
    entry("a", date),
  ];
  for (const list of [entries, entries.toReversed()]) {
    for (const select of [published, featured])
      assert.deepEqual(slugs(select(list)), ["z", "a", "b"]);
  }
  assert.deepEqual(slugs(entries), ["b", "z", "a"]);
});
