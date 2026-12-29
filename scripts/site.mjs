import { URL } from "node:url";
import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  cpSync,
  readFileSync,
  readdirSync,
  mkdtempSync,
  writeFileSync,
  rmSync,
  lstatSync,
} from "node:fs";
import { resolve, extname, join } from "node:path";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { parse } from "yaml";
import { published } from "../src/lib/publication.ts";

export function inventory(root) {
  const routes = ["/", "/about/", "/projects/", "/blog/"];
  if (root !== ".") routes.push("/contact/");
  const entries = {};
  for (const collection of ["projects", "blog"]) {
    const dir = join(root, "src/content", collection);
    const files = readdirSync(dir, { recursive: true }).filter((f) =>
      /\.mdx?$/.test(f),
    );
    const records = files.map((f) => ({
      data: parse(readFileSync(join(dir, f), "utf8").split(/^---\s*$/m)[1]),
    }));
    for (const { data } of published(records)) {
      const path = "/" + collection + "/" + data.slug + "/";
      routes.push(path);
      entries[path] = data;
    }
  }
  return { routes, entries };
}
export const digest = (bytes) =>
  createHash("sha256").update(bytes).digest("hex");
export function artifact(root) {
  const dir = join(root, "dist");
  const files = {};
  for (const path of readdirSync(dir, { recursive: true }).sort()) {
    const file = join(dir, path);
    const stat = lstatSync(file);
    if (stat.isDirectory()) continue;
    if (!stat.isFile()) throw Error("Non-regular output");
    files["/" + path] = readFileSync(file);
  }
  const manifest = Object.entries(files).map(([path, data]) => ({
    path,
    sha256: digest(data),
    bytes: data.length,
    gzip: gzipSync(data).length,
  }));
  const hash = digest(
    manifest.map((f) => f.sha256 + "  " + f.path + "\n").join(""),
  );
  return { files, manifest, hash };
}
const mime = {
  ".png": "image/png",
  ".css": "text/css",
  ".html": "text/html",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".js": "text/javascript",
};
export async function serve(run) {
  const root = mkdtempSync(resolve(".quality-"));
  try {
    for (const name of ["astro.config.mjs", "src", "public", "tsconfig.json"])
      cpSync(name, join(root, name), {
        recursive: true,
        filter: (p) => !p.includes("src/content/"),
      });
    mkdirSync(join(root, "src/content/projects"), { recursive: true });
    cpSync(
      "tests/content/reading.md.fixture",
      join(root, "src/content/blog/reading.md"),
    );
    writeFileSync(
      join(root, "src/data/contact.ts"),
      'export const channels=[{label:"Test destination",href:"https://example.org/"}];',
    );
    execFileSync(resolve("node_modules/.bin/astro"), ["build"], {
      cwd: root,
      stdio: "pipe",
    });
    for (const [name, base, port] of [
      ["production", ".", 4375],
      ["fixture", root, 4376],
    ]) {
      const site = artifact(base);
      const origin = "http://127.0.0.1:" + port;
      const server = createServer((req, res) => {
        let path = new URL(req.url, origin).pathname;
        if (path.endsWith("/")) path += "index.html";
        const body = site.files[path];
        if (!body) return res.writeHead(404).end();
        res.setHeader(
          "Content-Type",
          path === "/rss.xml"
            ? "application/rss+xml"
            : (mime[extname(path)] ?? "application/octet-stream"),
        );
        res.end(body);
      });
      await new Promise((ok, fail) =>
        server.once("error", fail).listen(port, "127.0.0.1", ok),
      );
      try {
        await run({ name, origin, ...site, ...inventory(base) });
      } finally {
        server.close();
      }
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
