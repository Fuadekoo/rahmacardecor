/**
 * Cache Components needs at least one entry from generateStaticParams. When
 * nothing is published yet, this placeholder prerenders as a 404 page.
 */
export const staticSlugs = (items: { slug: string }[]) =>
  items.length > 0 ? items.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
