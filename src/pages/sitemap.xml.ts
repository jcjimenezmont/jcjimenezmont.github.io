import type { APIRoute } from "astro";
import { articles, projects } from "../lib/content";
import { detailPath, navigation } from "../data/site";
import { escapeXml, xml } from "../lib/xml";
export const GET: APIRoute = async ({ site }) => {
  const paths = [
    "/",
    ...navigation.map((page) => page.href),
    ...(await projects.published()).map(({ data }) =>
      detailPath("projects", data.slug),
    ),
    ...(await articles.published()).map(({ data }) =>
      detailPath("blog", data.slug),
    ),
  ];
  return xml(
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map(
          (path) =>
            "<url><loc>" + escapeXml(new URL(path, site).href) + "</loc></url>",
        )
        .join("") +
      "</urlset>",
  );
};
