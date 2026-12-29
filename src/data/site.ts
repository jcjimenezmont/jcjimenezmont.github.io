import { channels } from "./contact";

export const pages = {
  about: { label: "About", href: "/about/" },
  projects: {
    label: "Projects",
    href: "/projects/",
    empty: "No projects have been published yet.",
  },
  blog: {
    label: "Engineering Blog",
    href: "/blog/",
    empty: "No articles have been published yet.",
  },
  contact: { label: "Contact", href: "/contact/" },
};

export const navigation = [
  pages.about,
  pages.projects,
  pages.blog,
  ...(channels.length ? [pages.contact] : []),
];

export const copy = {
  local: "On this page",
  philosophy: "Engineering Philosophy",
  project: "Case study",
  article: "Engineering article",
  published: "Published",
  updated: "Updated",
  repository: "Repository",
  demo: "Demo",
  code: "Code example",
  table: "Data table",
};
export function detailPath(collection: "projects" | "blog", slug: string) {
  return pages[collection].href + slug + "/";
}
