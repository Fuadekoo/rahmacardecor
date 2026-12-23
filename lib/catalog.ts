import type { Product } from "./types.ts";

export const sortLabels = {
  recommended: "Recommended",
  newest: "Newest",
  name: "Name, A to Z",
  "price-asc": "Price, low to high",
  "price-desc": "Price, high to low",
} as const;

type Sort = keyof typeof sortLabels;

export interface CatalogQuery {
  q: string;
  category: string;
  sort: string;
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export function parseCatalogQuery(params: Record<string, string | string[] | undefined>): CatalogQuery & { sort: Sort } {
  const sort = first(params.sort);
  return {
    q: first(params.q).trim().slice(0, 100),
    category: first(params.category),
    sort: sort in sortLabels ? (sort as Sort) : "recommended",
  };
}

export function catalogHref({ q, category, sort }: CatalogQuery) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  if (sort && sort !== "recommended") params.set("sort", sort);
  const query = params.toString();
  return query ? `/products?${query}` : "/products";
}

/** Products without a price always sort after priced ones. */
const byPrice = (direction: 1 | -1) => (a: Product, b: Product) => {
  if (a.price === null || b.price === null) return Number(a.price === null) - Number(b.price === null);
  return (a.price - b.price) * direction;
};

export function filterProducts(products: Product[], { q, category, sort }: CatalogQuery) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = products.filter((product) => {
    if (category && product.category?.slug !== category) return false;
    const text = `${product.name} ${product.summary} ${product.category?.name ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });

  switch (sort) {
    case "newest":
      return found.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "name":
      return found.toSorted((a, b) => a.name.localeCompare(b.name));
    case "price-asc":
      return found.toSorted(byPrice(1));
    case "price-desc":
      return found.toSorted(byPrice(-1));
    default:
      return found.toSorted((a, b) => Number(b.featured) - Number(a.featured));
  }
}
