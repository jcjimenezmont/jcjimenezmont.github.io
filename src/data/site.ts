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

export const descriptions: Record<string, string> = {
  "/about/":
    "José Carlos Jiménez’s engineering philosophy and approach to site reliability.",
  "/projects/": "Project case studies by José Carlos Jiménez.",
  "/blog/":
    "Engineering articles by José Carlos Jiménez on building and operating reliable systems.",
  "/contact/": "Public contact channels for José Carlos Jiménez.",
};
