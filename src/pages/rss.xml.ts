import type { APIRoute } from "astro";
import { articles } from "../lib/content";
import { detailPath, descriptions, pages } from "../data/site";
import { identity } from "../data/home";
import { escapeXml, xml } from "../lib/xml";
export const GET: APIRoute = async ({ site }) => {
  const items = (await articles.published()).map(({ data }) => {
    const link = escapeXml(new URL(detailPath("blog", data.slug), site).href);
    return `<item><title>${escapeXml(data.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><description>${escapeXml(data.summary)}</description><pubDate>${new Date(data.publishedAt + "T00:00:00Z").toUTCString()}</pubDate></item>`;
  });
  const { label, href } = pages.blog;
  return xml(
    `<rss version="2.0"><channel><title>${escapeXml(label + " — " + identity.name)}</title><link>${escapeXml(new URL(href, site).href)}</link><description>${escapeXml(descriptions[href])}</description><language>en</language>${items.join("")}</channel></rss>`,
    "application/rss+xml",
  );
};
