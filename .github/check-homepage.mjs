import { existsSync, readFileSync } from "node:fs";

if (!existsSync("dist/index.html")) {
  throw new Error("Pages dry run requires a generated dist/index.html.");
}

const html = readFileSync("dist/index.html", "utf8");
const text = (html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
  .replace(/<[^>]*>|&nbsp;/gi, " ")
  .replace(/\s+/g, " ")
  .trim();

if (
  !text ||
  /bootstrap ok|smoke test|coming soon|under construction|placeholder/i.test(
    text,
  )
) {
  throw new Error("Pages dry run requires a homepage with reviewed content.");
}
