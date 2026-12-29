import test from "node:test";
import assert from "node:assert/strict";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { identity, focusAreas, sections } from "../../src/data/home.ts";

test("homepage previews and navigation follow the public selectors across rebuilds", (t) => {
  const root = mkdtempSync(resolve(".homepage-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = (path) => join(root, path);
  for (const path of [
    "astro.config.mjs",
    "src/content.config.ts",
    "src/lib",
    "src/styles",
    "src/layouts",
    "src/components",
    "src/data",
    "src/pages/index.astro",
    "public/fonts",
    "tsconfig.json",
  ]) {
    cpSync(path, file(path), { recursive: true });
  }
  for (const collection of ["blog", "projects"])
    mkdirSync(file("src/content/" + collection), { recursive: true });

  function entry(collection, slug, fields = {}) {
    const data = {
      title: collection + " specimen " + slug,
      slug,
      summary: "Neutral copy for layout verification.",
      draft: false,
      ...(collection === "blog"
        ? { publishedAt: "2026-01-01" }
        : { featured: true }),
      ...fields,
    };
    writeFileSync(
      file(`src/content/${collection}/${slug}.md`),
      "---\n" + JSON.stringify(data) + "\n---\n",
    );
  }

  function build(projects = [], articles = []) {
    execFileSync(resolve("node_modules/.bin/astro"), ["build"], {
      cwd: root,
      stdio: "pipe",
    });
    const html = readFileSync(file("dist/index.html"), "utf8");
    const text = html
      .replace(/<[^>]+>/g, " ")
      .replaceAll("&amp;", "&")
      .replace(/\s+/g, " ");
    for (const copy of [
      identity.brand.label,
      identity.profile.label,
      identity.name,
      identity.role,
      identity.headline.join(" "),
      identity.introduction,
      ...focusAreas.flatMap((a) => [a.title, a.description]),
    ])
      assert(text.includes(copy), copy);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert(html.includes('href="' + identity.profile.href + '"'));
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
      if (href === identity.profile.href || href === "https://example.org/")
        continue;
      assert(
        href.startsWith("#") && html.includes('id="' + href.slice(1) + '"'),
        href,
      );
    }
    for (const [section, titles] of [
      [sections.projects, projects],
      [sections.articles, articles],
    ]) {
      assert.equal(html.includes('id="' + section.id + '"'), titles.length > 0);
      assert.equal(
        html.includes('href="#' + section.id + '"'),
        titles.length > 0,
      );
      assert.equal(text.includes(section.label), titles.length > 0);
    }
    const titles = [
      ...html.matchAll(/<article\b[^>]*>[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/g),
    ].map(([, s]) => s.replace(/<[^>]+>|↗/g, "").trim());
    assert.deepEqual(titles, [...projects, ...articles]);
    assert.doesNotMatch(html, /excluded-marker/);
    return html;
  }
  build();
  entry("projects", "excluded-marker", { draft: true });
  entry("blog", "excluded-marker", { draft: true });
  build();
  entry("projects", "excluded-marker", { featured: false });
  build();
  entry("blog", "a");
  build([], ["blog specimen a"]);
  entry("blog", "a", { draft: true });
  entry("projects", "a");
  build(["projects specimen a"]);
  for (const slug of ["d", "b", "a", "c"]) {
    entry(
      "projects",
      slug,
      slug === "b" ? { repositoryUrl: "https://example.org/" } : {},
    );
    entry("blog", slug, slug === "d" ? { publishedAt: "2026-02-01" } : {});
  }
  const html = build(
    ["projects specimen a", "projects specimen b", "projects specimen c"],
    ["blog specimen d", "blog specimen a", "blog specimen b"],
  );
  assert.equal(html.match(/<time\b[^>]*datetime=/g)?.length, 3);
  assert.match(html, /<h3>\s*projects specimen a\s*<\/h3>/);
  assert.match(html, /<h3>\s*<a [^>]*href="https:\/\/example\.org\/"/);
  for (const slug of ["a", "b", "c", "d"]) {
    entry("projects", slug, { draft: true });
    entry("blog", slug, { draft: true });
  }
  const clean = build();
  assert.doesNotMatch(clean, /specimen|Neutral copy|example\.org/);
});
