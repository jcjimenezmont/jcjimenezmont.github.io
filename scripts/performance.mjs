import { execFileSync } from "node:child_process";
import console from "node:console";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import process from "node:process";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright-core";
import lighthouse from "lighthouse";
import { serve, digest } from "./site.mjs";

const out = process.argv[2] ?? "quality-reports";
mkdirSync(out);
const chrome = chromium.executablePath();
const flags = [
  "--remote-debugging-port=9388",
  "--disable-extensions",
  "--lang=en-US",
];
const settings = {
  port: 9388,
  onlyCategories: ["performance"],
  output: "json",
  logLevel: "error",
  formFactor: "mobile",
  locale: "en-US",
  screenEmulation: {
    mobile: true,
    width: 390,
    height: 844,
    deviceScaleFactor: 3,
    disabled: false,
  },
  throttlingMethod: "simulate",
  throttling: { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4 },
};
const cmd = (...args) =>
  execFileSync(args.shift(), args, { encoding: "utf8" }).trim();
const report = {
  revision: cmd("git", "rev-parse", "HEAD"),
  lock: digest(readFileSync("package-lock.json")),
  node: process.version,
  npm: cmd("npm", "-v"),
  os: os.version(),
  arch: os.arch(),
  cpu: os.cpus()[0].model,
  cores: os.cpus().length,
  memory: os.totalmem(),
  zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  browserDigest: digest(readFileSync(chrome)),
  flags,
  settings,
  sites: {},
};
const save = () =>
  writeFileSync(out + "/summary.json", JSON.stringify(report, null, 2) + "\n");
const metrics = [
  "largest-contentful-paint",
  "cumulative-layout-shift",
  "total-blocking-time",
  "first-contentful-paint",
  "speed-index",
];
let failed = false;
async function measure(url, file) {
  const browser = await chromium.launch({
    executablePath: chrome,
    args: flags,
  });
  try {
    const { lhr } = await lighthouse(url, settings);
    writeFileSync(file, gzipSync(JSON.stringify(lhr)));
    const score = lhr.categories.performance.score;
    if (
      lhr.runtimeError ||
      lhr.finalDisplayedUrl !== url ||
      !Number.isFinite(score) ||
      metrics.some((key) => !Number.isFinite(lhr.audits[key].numericValue))
    )
      throw Error("Invalid navigation or metric " + file);
    return {
      score: score * 100,
      ...Object.fromEntries(
        metrics.map((key) => [key, lhr.audits[key].numericValue]),
      ),
    };
  } finally {
    await browser.close();
  }
}
try {
  await serve(async ({ name, origin, hash, manifest }) => {
    const pages = {};
    report.sites[name] = { hash, manifest, pages };
    const paths =
      name === "production"
        ? ["/", "/about/", "/projects/", "/projects/clearwallet/", "/blog/"]
        : ["/blog/reading-test/", "/contact/"];
    for (const path of paths) {
      const runs = [];
      pages[path] = { runs };
      const base =
        out +
        "/" +
        name +
        "-" +
        (path.slice(1, -1).replaceAll("/", "-") || "home");
      for (let i = 1; i <= 3; i++) {
        runs.push(await measure(origin + path, base + "-" + i + ".json.gz"));
        save();
      }
      const median = runs.map((r) => r.score).sort((a, b) => a - b)[1];
      pages[path].median = median;
      if (median < 90) failed = true;
      console.log(name, path, median);
      save();
    }
  });
  if (failed) {
    console.error("Performance threshold missed");
    process.exitCode = 1;
  }
} catch (error) {
  report.incomplete = true;
  save();
  console.error("Infrastructure or invalid measurement", error);
  process.exitCode = 2;
}
