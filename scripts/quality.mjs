import console from "node:console";
import { URL } from "node:url";
/* global document, DOMParser, axe, innerWidth */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { chromium } from "playwright-core";
import { serve, digest } from "./site.mjs";
import { identity } from "../src/data/home.ts";

const host = "https://jcjimenezmont.github.io";
const artwork = {
  "/favicon-16.png": [
    16,
    16,
    "aa620f3630a05245aef663d6bbc5bf87e288e4877fd165b7c918b45a2f438972",
  ],
  "/favicon-32.png": [
    32,
    32,
    "8a78ad9ab8497e384a2656b2410ea2999dae92d3e4232eb497fc50b7017171ee",
  ],
  "/favicon-64.png": [
    64,
    64,
    "316dd3f48d9ab7633359cea785116a8c24d58c5926f512e522987eaf06d3628f",
  ],
  "/social.png": [
    1200,
    630,
    "e8855d97a6a4cfbfbccae47c4427466314eef9a971d475f9f5b76033bcee3b4a",
  ],
};
function sameRoutes(actual, expected) {
  assert.deepEqual(
    [...actual].sort(),
    [...expected].sort(),
    "Unexpected, duplicate or missing public route",
  );
}
function inspect(text) {
  if (
    /reading-test|example\.org|specimen|test fixture|\bdraft\s*[:=]|-----BEGIN .*PRIVATE KEY|github_pat_|gh[pousr]_|AKIA[A-Z0-9]{16}|(?:password|api[_-]?key|secret)\s*[:=]|\/Users\/|mailto:|\b[\w.+-]+@[\w.-]+\.[a-z]+/i.test(
      text,
    )
  )
    throw Error("Review private or test output locally");
}
for (const bad of [[], ["/", "/"], ["/", "/stale/"]])
  assert.throws(() => sameRoutes(bad, ["/"]));
for (const bad of ["draft: true", "reading-test", "api_key=value"])
  assert.throws(() => inspect(bad));

// Executed in the browser so XML and HTML use native parsers.
function readPage() {
  function one(selector, attr = "content") {
    const nodes = document.querySelectorAll(selector);
    if (nodes.length !== 1) throw Error(selector);
    return attr ? nodes[0].getAttribute(attr) : nodes[0].textContent;
  }
  const meta = {};
  for (const key of [
    "description",
    "twitter:title",
    "twitter:description",
    "twitter:card",
    "twitter:image",
    "twitter:image:alt",
    "og:image",
    "og:image:alt",
    "og:image:width",
    "og:image:height",
    "og:image:type",
    "og:title",
    "og:url",
    "og:description",
    "og:type",
    "og:site_name",
  ]) {
    meta[key] = one(
      "meta[" +
        (key.startsWith("og:") ? "property" : "name") +
        '="' +
        key +
        '"]',
    );
  }
  return {
    meta,
    icons: [...document.querySelectorAll('link[rel="icon"]')].map((e) => [
      e.type,
      e.sizes.value,
      e.getAttribute("href"),
    ]),
    title: one("title", null),
    canonical: one("link[rel=canonical]", "href"),
    rss: one('link[rel=alternate][type="application/rss+xml"]', "href"),
    dates: [...document.querySelectorAll('meta[property^="article:"]')].map(
      (e) => [e.getAttribute("property"), e.content],
    ),
    ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
    refs: [...document.querySelectorAll("[href],[src]")].map((e) => [
      e.tagName,
      e.getAttribute("href") ?? e.getAttribute("src"),
    ]),
  };
}
function discovery([map, feed]) {
  const parse = (s) => new DOMParser().parseFromString(s, "application/xml");
  const urls = parse(map),
    rss = parse(feed);
  if (
    urls.documentElement.namespaceURI !==
      "http://www.sitemaps.org/schemas/sitemap/0.9" ||
    rss.documentElement.getAttribute("version") !== "2.0"
  )
    throw Error("Invalid XML");
  const channel = rss.querySelector("rss > channel");
  for (const key of ["title", "link", "description"])
    if (!channel.querySelector(":scope > " + key)?.textContent.trim())
      throw Error(key);
  return {
    paths: [...urls.querySelectorAll("urlset > url > loc")].map(
      (n) => n.textContent,
    ),
    items: [...channel.querySelectorAll("item")].map((item) =>
      ["title", "description", "link", "guid", "pubDate"].map(
        (tag) => item.querySelector(tag).textContent,
      ),
    ),
  };
}

const browser = await chromium.launch({
  executablePath: chromium.executablePath(),
});
try {
  await serve(async ({ name, origin, files, routes, entries, hash }) => {
    console.log(name, hash);
    const prod = name === "production";
    const paths = Object.keys(files);
    sameRoutes(
      paths.filter((p) => p.endsWith(".html")),
      routes.map((p) => p + "index.html"),
    );
    for (const path of paths) {
      if (
        !Object.hasOwn(artwork, path) &&
        !path.endsWith(".html") &&
        !/^\/(?:\.gitkeep|robots\.txt|(?:sitemap|rss)\.xml|fonts\/(?:geist|jetbrains-mono)(?:-LICENSE\.txt|-latin-wght-normal\.woff2)|_astro\/[\w.-]+\.(?:css|js))$/.test(
          path,
        )
      )
        throw Error("Unexpected output file");
      if (prod && !Object.hasOwn(artwork, path) && !path.endsWith(".woff2"))
        inspect(files[path].toString());
    }
    assert.equal(
      files["/robots.txt"].toString(),
      "User-agent: *\nAllow: /\nSitemap: " + host + "/sitemap.xml\n",
    );
    for (const [file, body] of Object.entries(files)) {
      if (!file.endsWith(".css")) continue;
      for (const [, asset] of body
        .toString()
        .matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        const url = new URL(asset, host + file);
        assert(
          url.origin === host && Object.hasOwn(files, url.pathname),
          "Missing or remote CSS asset",
        );
      }
    }
    const page = await browser.newPage({ reducedMotion: "reduce" });
    for (const [file, [width, height, sha]] of Object.entries(artwork)) {
      const response = await page.request.get(origin + file);
      assert.equal(response.headers()["content-type"], "image/png");
      const png = await response.body();
      assert.equal(digest(png), sha);
      assert.equal(png.readUInt32BE(16), width);
      assert.equal(png.readUInt32BE(20), height);
    }
    const failures = [];
    await page.route("**/*", (route) => {
      if (new URL(route.request().url()).origin === origin)
        return route.continue();
      failures.push("external request");
      return route.abort();
    });
    page.on("response", (r) => {
      if (!r.ok()) failures.push("failed resource");
    });
    page.on("pageerror", () => failures.push("script error"));
    const { paths: urls, items } = await page.evaluate(discovery, [
      files["/sitemap.xml"].toString(),
      files["/rss.xml"].toString(),
    ]);
    sameRoutes(
      urls,
      routes.map((p) => host + p),
    );
    assert.deepEqual(
      items,
      Object.entries(entries)
        .filter(([, e]) => e.publishedAt)
        .map(([p, e]) => [
          e.title,
          e.summary,
          host + p,
          host + p,
          new Date(e.publishedAt + "T00:00:00Z").toUTCString(),
        ]),
    );
    const titles = new Set(),
      descriptions = new Set(),
      ids = new Map(),
      fragments = [];
    for (const path of routes) {
      const response = await page.goto(origin + path);
      assert.match(response.headers()["content-type"], /^text\/html/);
      const {
        title,
        meta,
        icons,
        canonical,
        rss,
        dates,
        refs,
        ids: anchors,
      } = await page.evaluate(readPage);
      ids.set(path, anchors);
      const data = entries[path];
      assert(
        title.trim() &&
          meta.description.trim() &&
          !titles.has(title) &&
          !descriptions.has(meta.description),
        "Missing or duplicate metadata",
      );
      titles.add(title);
      descriptions.add(meta.description);
      if (data)
        assert(
          title.includes(data.title) && meta.description.includes(data.summary),
        );
      assert.equal(canonical, host + path);
      assert.equal(rss, "/rss.xml");
      assert.deepEqual(
        icons,
        [16, 32, 64].map((n) => [
          "image/png",
          n + "x" + n,
          "/favicon-" + n + ".png",
        ]),
      );
      const alt =
        identity.name +
        ". " +
        identity.role +
        ". " +
        identity.headline.join(" ");
      assert.deepEqual(meta, {
        description: meta.description,
        "twitter:title": title,
        "twitter:description": meta.description,
        "twitter:card": "summary_large_image",
        "twitter:image": host + "/social.png",
        "twitter:image:alt": alt,
        "og:image": host + "/social.png",
        "og:image:alt": alt,
        "og:image:width": "1200",
        "og:image:height": "630",
        "og:image:type": "image/png",
        "og:title": title,
        "og:description": meta.description,
        "og:url": canonical,
        "og:type": data?.publishedAt ? "article" : "website",
        "og:site_name": identity.name,
      });
      assert.deepEqual(
        dates,
        [
          ["article:published_time", data?.publishedAt],
          ["article:modified_time", data?.updatedAt],
        ]
          .filter(([, d]) => d)
          .map(([k, d]) => [k, d + "T00:00:00Z"]),
      );
      for (const [tag, ref] of refs) {
        assert(ref);
        const u = new URL(ref, canonical);
        if (u.origin !== host) {
          assert(tag === "A" && u.protocol === "https:");
          continue;
        }
        assert(
          routes.includes(u.pathname) || Object.hasOwn(files, u.pathname),
          "Missing internal target",
        );
        if (u.hash)
          fragments.push([u.pathname, decodeURIComponent(u.hash.slice(1))]);
      }
      for (const colorScheme of ["dark", "light"]) {
        await page.emulateMedia({ colorScheme });
        for (const width of [1440, 390, 320, 768]) {
          await page.setViewportSize({ width, height: 844 });
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            "Page overflow " + path,
          );
          if (width === 320) {
            const style = await page.addStyleTag({
              content:
                "* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p{margin-bottom:2em!important}",
            });
            assert(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth,
              ),
              "Text spacing overflow " + path,
            );
            await style.evaluate((el) => el.remove());
          }
          if (width !== 390 && width !== 1440) continue;
          if (width === 390) {
            await page.focus("#menu");
            await page.keyboard.press("Enter");
            for (const el of await page
              .locator("#menu,#theme,header a")
              .all()) {
              const box = await el.boundingBox();
              assert(
                box && box.width >= 44 && box.height >= 44,
                "Touch target " + path + " " + JSON.stringify(box),
              );
            }
          }
          await page.addScriptTag({
            path: resolve("node_modules/axe-core/axe.min.js"),
          });
          const result = await page.evaluate(async () => {
            const { violations } = await axe.run(document, {
              runOnly: {
                type: "tag",
                values: [
                  "wcag2a",
                  "wcag2aa",
                  "wcag21a",
                  "wcag21aa",
                  "wcag22aa",
                ],
              },
            });
            return violations.map((v) => [v.id, v.nodes.map((n) => n.target)]);
          });
          if (result.length) failures.push([path, colorScheme, width, result]);
          if (width === 390) {
            await page.keyboard.press("Escape");
            assert.equal(
              await page.getAttribute("#menu", "aria-expanded"),
              "false",
            );
          }
        }
      }
      console.log(path, "checked");
    }
    for (const [path, id] of fragments)
      assert(ids.get(path)?.includes(id), "Missing fragment");
    await page.close();
    assert.deepEqual(failures, []);
  });
} finally {
  await browser.close();
}
