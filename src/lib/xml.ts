export function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
export function xml(body: string, type = "application/xml") {
  return new Response('<?xml version="1.0" encoding="UTF-8"?>' + body, {
    headers: { "Content-Type": type + "; charset=utf-8" },
  });
}
