import test from "node:test";
import assert from "node:assert/strict";
import {
  cpSync,
  existsSync,
  readdirSync,
  renameSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { identity, focusAreas, sections } from "../../src/data/home.ts";

test("portfolio previews, navigation and generated routes follow publication changes", (t) => {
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
    "src/pages",
    "public/fonts",
    "tsconfig.json",
  ]) {
    cpSync(path, file(path), { recursive: true });
  }
  for (const collection of ["blog", "projects"])
    mkdirSync(file("src/content/" + collection), { recursive: true });

  const contact = file("src/data/contact.ts");
  const noChannels = "export const channels = [];";
  writeFileSync(contact, noChannels);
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
    assert.match(html, /View GitHub profile\s*<span aria-hidden="true">\s*↗/);
    assert.equal(
      html.match(/→/g)?.length ?? 0,
      projects.length + articles.length,
    );
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert(html.includes('href="' + identity.profile.href + '"'));
    const files = readdirSync(file("dist"), { recursive: true }).filter(
      (path) => path.endsWith(".html"),
    );
    const sitemap = readFileSync(file("dist/sitemap.xml"), "utf8");
    const rss = readFileSync(file("dist/rss.xml"), "utf8");
    const urls = files.map(
      (f) => "https://jcjimenezmont.github.io/" + f.slice(0, -10),
    );
    assert.deepEqual(
      [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(),
      urls.sort(),
    );
    assert.deepEqual(
      [...rss.matchAll(/<guid[^>]*>(.*?)<\/guid>/g)].map((m) => m[1]).sort(),
      urls.filter((u) => u.includes("/blog/") && !u.endsWith("/blog/")),
    );
    assert.doesNotMatch(
      rss + sitemap,
      /implicit-marker|Implicit draft summary/,
    );
    for (const path of files) {
      const page = readFileSync(file("dist/" + path), "utf8");
      assert.doesNotMatch(page, /implicit-marker|Implicit draft summary/);
      const route = "/" + path.slice(0, -"index.html".length);
      assert.equal(page.match(/<h1\b/g)?.length, 1, path);
      const current = [...page.matchAll(/<a [^>]*aria-current="page"[^>]*>/g)];
      assert.equal(
        current.length,
        ["/about/", "/blog/", "/projects/", "/contact/"].includes(route)
          ? 1
          : 0,
        path,
      );
      if (current.length)
        assert(current[0][0].includes('href="' + route + '"'));
      assert.equal(
        page.includes('href="/contact/"'),
        files.includes("contact/index.html"),
      );
      for (const [, href] of page.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
        if (href.startsWith("#"))
          assert(page.includes('id="' + href.slice(1) + '"'), href);
        else if (href.startsWith("/"))
          assert(files.includes(href.slice(1) + "index.html"), href);
        else
          assert(
            [identity.profile.href, "https://example.org/"].includes(href),
            href,
          );
      }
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
    ].map(([, s]) => s.replace(/<[^>]+>|→/g, "").trim());
    assert.deepEqual(titles, [...projects, ...articles]);
    for (const [, href, collection, slug] of html.matchAll(
      /<h3>\s*<a [^>]*href="([^"]+)"[^>]*>\s*(projects|blog) specimen (\w+)/g,
    )) {
      assert.equal(href, `/${collection}/${slug}/`);
    }
    assert.doesNotMatch(html, /excluded-marker/);
    return html;
  }
  const output = (route) => file(`dist/${route}/index.html`);
  const read = (route) => readFileSync(output(route), "utf8");
  build();
  assert.match(read("projects"), /No projects have been published yet/);
  assert.match(read("blog"), /No articles have been published yet/);
  assert(!existsSync(output("contact")));
  for (const name of ["projects", "blog"]) {
    entry(name, "implicit-marker", {
      draft: undefined,
      summary: "Implicit draft summary",
    });
  }
  entry("projects", "excluded-marker", { draft: true });
  entry("blog", "excluded-marker", { draft: true });
  build();
  for (const name of ["projects", "blog"]) {
    assert(!existsSync(output(name + "/excluded-marker")));
    assert(!read(name).includes("excluded-marker"));
  }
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
    entry(
      "blog",
      slug,
      slug === "d" ? { publishedAt: "2026-02-01", summary: "A & B < C" } : {},
    );
  }
  const html = build(
    ["projects specimen a", "projects specimen b", "projects specimen c"],
    ["blog specimen d", "blog specimen a", "blog specimen b"],
  );
  assert(
    readFileSync(file("dist/rss.xml"), "utf8").includes("A &amp; B &lt; C"),
  );
  assert.equal(html.match(/<time\b[^>]*datetime=/g)?.length, 3);
  assert.match(html, /href="\/projects\/a\/"/);
  assert.match(html, /href="\/blog\/d\/"/);
  assert.match(read("projects/b"), /href="https:\/\/example\.org\/"/);
  assert(read("projects").includes('href="/projects/excluded-marker/"'));
  assert(
    read("blog").indexOf('href="/blog/d/"') <
      read("blog").indexOf('href="/blog/a/"'),
  );
  for (const slug of ["a", "b", "c", "d"]) {
    entry("projects", slug, { draft: true });
    entry("blog", slug, { draft: true });
  }
  rmSync(file("src/content/projects/excluded-marker.md"));
  const clean = build();
  for (const name of ["blog", "projects"]) {
    assert.deepEqual(readdirSync(file("dist/" + name)), ["index.html"]);
    assert(!read(name).includes("specimen"));
  }
  assert.doesNotMatch(clean, /specimen|Neutral copy|example\.org/);
  writeFileSync(
    contact,
    'export const channels=[{label:"Test destination",href:"https://example.org/"}];',
  );
  cpSync("tests/content/reading.md.fixture", file("src/content/blog/test.md"));
  writeFileSync(
    file("src/content/projects/format.mdx"),
    "---\ntitle: Format test\nslug: format\nsummary: Test\ndraft: false\n---\n\n<strong>MDX rendering</strong>",
  );
  build([], ["Technical reading specimen"]);
  assert.match(read("contact"), /Test destination/);
  assert.match(read("projects/format"), /<strong>MDX rendering<\/strong>/);
  assert.match(read("blog/reading-test"), /<table/);
  assert.match(read("blog/reading-test"), /href="\/blog\/"/);
  assert.match(read(""), /href="\/blog\/reading-test\/"/);
  assert.match(read("blog/reading-test"), /datetime="2026-01-02"/);
  renameSync(
    file("src/content/blog/test.md"),
    file("src/content/blog/renamed.md"),
  );
  writeFileSync(contact, noChannels);
  build([], ["Technical reading specimen"]);
  assert(existsSync(output("blog/reading-test")));
  assert(!existsSync(output("contact")));
  rmSync(file("src/content/blog/renamed.md"));
  build();
  assert(!existsSync(output("blog/reading-test")));
  assert.doesNotMatch(read("blog"), /Technical reading specimen/);
});
