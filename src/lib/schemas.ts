import { z } from "astro/zod";

const text = z.string().trim().min(1);
const common = {
  title: text,
  summary: text,
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  draft: z.boolean().default(true),
  featured: z.boolean().default(false),
  tags: z
    .array(text)
    .refine((tags) => new Set(tags).size === tags.length, "Duplicate tag")
    .default([]),
};

const publicUrl = z.url({ protocol: /^https$/ }).refine((value) => {
  const url = URL.parse(value);
  return (
    /^https:\/\/[^/\\\s]/.test(value) &&
    !/[\\\s]/.test(value) &&
    !!url?.hostname &&
    !url.username &&
    !url.password
  );
}, "Expected an absolute HTTPS URL without credentials");

export const projectSchema = z.strictObject({
  ...common,
  repositoryUrl: publicUrl.optional(),
  demoUrl: publicUrl.optional(),
});

export const articleSchema = z
  .strictObject({
    ...common,
    publishedAt: z.iso.date(),
    updatedAt: z.iso.date().optional(),
  })
  .refine(
    ({ publishedAt, updatedAt }) =>
      updatedAt === undefined || updatedAt >= publishedAt,
    {
      path: ["updatedAt"],
      message: "Cannot precede publishedAt",
    },
  );

export type Project = z.infer<typeof projectSchema>;
export type Article = z.infer<typeof articleSchema>;
