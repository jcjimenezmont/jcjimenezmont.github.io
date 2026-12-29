import type { Article, Project } from "./schemas";

type Entry = { data: Article | Project };

export function published<T extends Entry>(entries: readonly T[]): T[] {
  return entries
    .filter(({ data }) => data.draft === false)
    .sort(({ data: a }, { data: b }) => {
      if (
        "publishedAt" in a &&
        "publishedAt" in b &&
        a.publishedAt !== b.publishedAt
      ) {
        return a.publishedAt > b.publishedAt ? -1 : 1;
      }
      return a.slug === b.slug ? 0 : a.slug < b.slug ? -1 : 1;
    });
}

export function featured<T extends Entry>(entries: readonly T[]): T[] {
  return published(entries).filter(({ data }) => data.featured);
}

export function bySlug<T extends Entry>(
  entries: readonly T[],
  slug: string,
): T | undefined {
  return published(entries).find(({ data }) => data.slug === slug);
}
