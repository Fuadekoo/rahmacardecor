import type { MetadataRoute } from "next";
import { getCategories, getProducts, getServices } from "@/lib/content";
import { absoluteUrl, mainNav } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, services] = await Promise.all([getCategories(), getProducts(), getServices()]);
  return [
    "/",
    ...mainNav.map(({ href }) => href),
    ...categories.map((c) => `/products/category/${c.slug}`),
    ...products.map((p) => `/products/${p.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
