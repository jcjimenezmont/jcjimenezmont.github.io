export function assertUniqueSlugs(
  collection: string,
  entries: readonly { id: string; data: Record<string, unknown> }[],
) {
  const paths = new Map<string, string>();
  for (const { id, data } of entries) {
    const slug = data.slug;
    if (typeof slug !== "string")
      throw new Error(`Invalid slug in ${collection}/${id}`);
    const previous = paths.get(slug);
    if (previous !== undefined)
      throw new Error(`Duplicate slug in ${collection}: ${previous} and ${id}`);
    paths.set(slug, id);
  }
}
