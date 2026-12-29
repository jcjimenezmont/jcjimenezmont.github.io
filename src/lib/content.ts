import { getCollection, type CollectionEntry } from "astro:content";
import { assertUniqueSlugs } from "./slugs";
import { bySlug, featured, published } from "./publication";

function selectors<
  T extends CollectionEntry<"blog"> | CollectionEntry<"projects">,
>(load: () => Promise<T[]>) {
  async function entries() {
    const items = await load();
    // Live glob updates can occur after the initial collection sync.
    if (import.meta.env.DEV && items.length)
      assertUniqueSlugs(items[0].collection, items);
    return items;
  }
  return {
    published: async () => published(await entries()),
    featured: async () => featured(await entries()),
    bySlug: async (slug: string) => bySlug(await entries(), slug),
  };
}

export const articles = selectors(() => getCollection("blog"));
export const projects = selectors(() => getCollection("projects"));
