import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { parseCoordinates } from "./branches.ts";
import { db } from "./db/client.ts";
import { defaultSettings } from "./settings-defaults.ts";
import type { Branch, Category, GalleryItem, Product, Service, Settings, Testimonial } from "./types.ts";

/** One tag covers all public content: every admin change expires it. */
export const CONTENT_TAG = "content";

/** When true, drafts are visible on the public site and search indexing is off. */
export const SHOW_DRAFTS = process.env.SHOW_DRAFT_CONTENT === "true";

const visible = (table: string) => (SHOW_DRAFTS ? "1 = 1" : `${table}.status = 'published'`);

/** Rows come back typed by the schema; the driver only knows them as generic values. */
async function rows<T>(sql: string) {
  const result = await db.execute(sql);
  return result.rows as unknown as T[];
}

function cached() {
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
}

export async function getSettings(): Promise<Settings> {
  "use cache";
  cached();
  const stored = Object.fromEntries(
    (await rows<{ key: string; value: string }>("SELECT key, value FROM settings")).map((r) => [
      r.key,
      JSON.parse(r.value),
    ]),
  );
  const business = { ...defaultSettings.business, ...stored.business };
  return {
    business: {
      ...business,
      whatsapp: business.whatsapp || process.env.WHATSAPP_NUMBER || "",
      phone: business.phone || process.env.CONTACT_PHONE || "",
      email: business.email || process.env.CONTACT_EMAIL || "",
    },
    home: { ...defaultSettings.home, ...stored.home },
    about: { ...defaultSettings.about, ...stored.about },
  };
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cached();
  return (
    await rows<Category>(
      `SELECT id, slug, name, description, image, status FROM categories
       WHERE ${visible("categories")} ORDER BY sort, name`,
    )
  ).map((row) => ({ ...row }));
}

type ProductRow = Omit<Product, "images" | "specs" | "featured" | "category"> & {
  images: string;
  specs: string;
  featured: number;
  categorySlug: string | null;
  categoryName: string | null;
};

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cached();
  const found = await rows<ProductRow>(
    `SELECT products.*, categories.slug AS categorySlug, categories.name AS categoryName
     FROM products LEFT JOIN categories
       ON categories.id = products.categoryId AND ${visible("categories")}
     WHERE ${visible("products")} ORDER BY products.sort, products.name`,
  );
  return found.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    description: p.description,
    images: JSON.parse(p.images),
    specs: JSON.parse(p.specs),
    price: p.price,
    availability: p.availability,
    featured: Boolean(p.featured),
    status: p.status,
    createdAt: p.createdAt,
    category:
      p.categorySlug && p.categoryName ? { slug: p.categorySlug, name: p.categoryName } : null,
  }));
}

type ServiceRow = Omit<Service, "benefits" | "featured"> & { benefits: string; featured: number };

export async function getServices(): Promise<Service[]> {
  "use cache";
  cached();
  const found = await rows<ServiceRow>(
    `SELECT id, slug, name, summary, description, benefits, image, featured, status
     FROM services WHERE ${visible("services")} ORDER BY sort, name`,
  );
  return found.map((s) => ({
    ...s,
    benefits: JSON.parse(s.benefits),
    featured: Boolean(s.featured),
  }));
}

export async function getGallery(): Promise<GalleryItem[]> {
  "use cache";
  cached();
  return (
    await rows<GalleryItem>(
      `SELECT id, title, description, category, kind, image, beforeImage, status
       FROM gallery WHERE ${visible("gallery")} ORDER BY kind DESC, sort, createdAt DESC`,
    )
  ).map((row) => ({ ...row }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cached();
  return (
    await rows<Testimonial>(
      `SELECT id, author, vehicle, quote, status FROM testimonials
       WHERE ${visible("testimonials")} ORDER BY sort, createdAt DESC`,
    )
  ).map((row) => ({ ...row }));
}

type BranchRow = Omit<Branch, "hours" | "location"> & { hours: string; coordinates: string };

export async function getBranches(): Promise<Branch[]> {
  "use cache";
  cached();
  const found = await rows<BranchRow>(
    `SELECT id, name, address, landmark, city, phone, whatsapp, hours, coordinates, status
     FROM branches WHERE ${visible("branches")} ORDER BY sort, name`,
  );
  return found.map(({ hours, coordinates, ...branch }) => ({
    ...branch,
    hours: JSON.parse(hours),
    location: parseCoordinates(coordinates),
  }));
}
