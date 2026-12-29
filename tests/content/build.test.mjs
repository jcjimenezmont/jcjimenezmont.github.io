import test from "node:test";
import assert from "node:assert/strict";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";

test("isolated Astro builds validate sources and render public entries", (t) => {
  const root = mkdtempSync(resolve(".content-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const file = (path) => join(root, path);
  for (const path of [
    "astro.config.mjs",
    "src/content.config.ts",
    "src/lib",
    "tsconfig.json",
  ]) {
    cpSync(path, file(path), { recursive: true });
  }
  for (const path of ["src/pages", "src/content/blog", "src/content/projects"])
    mkdirSync(file(path), { recursive: true });
  function astro(command, ok = true) {
    const result = spawnSync(resolve("node_modules/.bin/astro"), [command], {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, NO_COLOR: "1", ASTRO_TELEMETRY_DISABLED: "1" },
    });
    const output = result.stdout + result.stderr;
    assert.equal(result.status, ok ? 0 : 1, output);
    return output;
  }
  const source = (slug, extra, body) => `---
title: Fixture
summary: Test only
slug: ${slug}
${extra}
---
${body}
`;
  const date = 'publishedAt: "2099-01-01"';
  const markdown = "**MARKDOWN_OK**";
  const mdx = 'import Marker from "../../Marker.astro";\n\n<Marker />';
  const write = (path, data) =>
    writeFileSync(file("src/content/" + path), data);
  writeFileSync(file("src/Marker.astro"), "<strong>COMPONENT_OK</strong>");
  write("blog/sample.md", source("alpha", "draft: false", markdown));
  const missing = astro("build", false);
  assert.match(missing, /publishedAt/);
  assert.match(missing, /sample\.md/);
  write(
    "blog/sample.md",
    source("alpha", date + '\nupdatedAt: "2098-12-31"', markdown),
  );
  assert.match(astro("build", false), /updatedAt/);
  write("blog/sample.md", source("alpha", date + "\ndraft: false", markdown));
  write("blog/sample.mdx", source("alpha", date, mdx));
  const duplicate = astro("build", false);
  assert.match(duplicate, /Duplicate slug/);
  assert.match(duplicate, /sample\.md\b/);
  assert.match(duplicate, /sample\.mdx/);
  write("blog/sample.mdx", source("beta", date, mdx));
  write("projects/sample.md", source("alpha", "demoUrl: /relative", markdown));
  const invalidProject = astro("build", false);
  assert.match(invalidProject, /demoUrl/);
  assert.match(invalidProject, /sample\.md/);
  write("projects/sample.md", source("alpha", "draft: true", markdown));
  write("projects/duplicate.md", source("alpha", "draft: true", markdown));
  const drafts = astro("build", false);
  assert.match(drafts, /Duplicate slug/);
  assert.match(drafts, /duplicate\.md/);
  rmSync(file("src/content/projects/duplicate.md"));
  for (const collection of ["blog", "projects"]) {
    const fields = (collection === "blog" ? date + "\n" : "") + "draft: false";
    write(collection + "/sample.md", source("alpha", fields, markdown));
    write(
      collection + "/sample.mdx",
      source("beta", fields + "\nfeatured: true", mdx),
    );
    write(
      collection + "/draft.mdx",
      source(
        "draft",
        (collection === "blog" ? date + "\n" : "") +
          "draft: true\nfeatured: true",
        "PRIVATE_MARKER",
      ),
    );
    write(
      collection + "/hidden.md",
      source(
        "hidden",
        (collection === "blog" ? date + "\n" : "") + "featured: true",
        "PRIVATE_MARKER",
      ),
    );
  }
  writeFileSync(
    file("src/pages/probe.astro"),
    `---
import { render } from "astro:content";
import { articles, projects } from "../lib/content";
for (const [name, group] of Object.entries({ articles, projects })) {
  for (const slug of ["draft", "hidden", "missing"]) {
    if (await group.bySlug(slug) !== undefined) throw Error(name + " exposed " + slug);
  }
  for (const slug of ["alpha", "beta"]) {
    if ((await group.bySlug(slug))?.data.slug !== slug) throw Error(name + " lost " + slug);
  }
  if ((await group.featured()).map(e => e.data.slug).join() !== "beta") throw Error(name + " featured selection");
}
const entries=[...await articles.published(),...await projects.published()];
const rendered=await Promise.all(entries.map(entry=>render(entry)));
---
{rendered.map(({Content})=><Content />)}
`,
  );
  astro("check");
  const verify = () => {
    astro("build");
    const html = readFileSync(file("dist/probe/index.html"), "utf8");
    assert.equal(html.match(/<strong>MARKDOWN_OK<\/strong>/g)?.length, 2, html);
    assert.equal(
      html.match(/<strong>COMPONENT_OK<\/strong>/g)?.length,
      2,
      html,
    );
    assert.doesNotMatch(html, /PRIVATE_MARKER/);
  };
  verify();
  renameSync(
    file("src/content/blog/sample.md"),
    file("src/content/blog/renamed.md"),
  );
  renameSync(
    file("src/content/projects/sample.mdx"),
    file("src/content/projects/moved.mdx"),
  );
  verify();
});
