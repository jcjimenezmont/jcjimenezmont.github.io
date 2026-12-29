import { assertUniqueSlugs } from "./lib/slugs";
import { defineCollection } from "astro:content";
import { glob, type Loader } from "astro/loaders";
import { articleSchema, projectSchema } from "./lib/schemas";

function sources(collection: "blog" | "projects"): Loader {
  const loader = glob({
    base: "./src/content/" + collection,
    pattern: "**/*.{md,mdx}",
    // Preserve the extension so even same-stem files reach validation.
    generateId: ({ entry }) => entry,
  });
  return {
    ...loader,
    async load(context) {
      await loader.load(context);
      assertUniqueSlugs(collection, context.store.values());
    },
  };
}

export const collections = {
  blog: defineCollection({ loader: sources("blog"), schema: articleSchema }),
  projects: defineCollection({
    loader: sources("projects"),
    schema: projectSchema,
  }),
};
