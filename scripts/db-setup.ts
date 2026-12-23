/** Creates the tables and, on a new database, inserts the starting content. */
import { randomUUID } from "node:crypto";
import { db } from "../lib/db/client.ts";
import { schema } from "../lib/db/schema.ts";
import { seedBranches, seedCategories, seedGallery, seedProducts, seedServices } from "../lib/db/seed.ts";

await db.batch(schema, "write");

const now = new Date().toISOString();
const insert = (table: string, row: Record<string, string | number>) => {
  const full = { id: randomUUID(), ...row, createdAt: now, updatedAt: now };
  const columns = Object.keys(full);
  return {
    sql: `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
    args: Object.values(full),
  };
};

const isSeeded = async (key: string) =>
  (await db.execute({ sql: "SELECT 1 FROM meta WHERE key = ?", args: [key] })).rows.length > 0;
const markSeeded = (key: string) => ({ sql: "INSERT INTO meta (key, value) VALUES (?, ?)", args: [key, now] });

if (!(await isSeeded("seeded"))) {
  const categoryIds = new Map(seedCategories.map((c) => [c.slug, randomUUID() as string]));

  await db.batch(
    [
      ...seedCategories.map((c, sort) =>
        insert("categories", { ...c, id: categoryIds.get(c.slug)!, status: "published", sort }),
      ),
      ...seedProducts.map(({ category, images, specs, featured, ...p }, sort) =>
        insert("products", {
          ...p,
          categoryId: categoryIds.get(category)!,
          images: JSON.stringify(images),
          specs: JSON.stringify(specs),
          featured: Number(featured ?? false),
          status: "published",
          sort,
        }),
      ),
      ...seedServices.map(({ benefits, featured, ...s }, sort) =>
        insert("services", {
          ...s,
          benefits: JSON.stringify(benefits),
          featured: Number(featured),
          sort,
        }),
      ),
      ...seedGallery.map((g, sort) => insert("gallery", { ...g, sort })),
      markSeeded("seeded"),
    ],
    "write",
  );
  console.log("Database created with starting content.");
} else {
  console.log("Database is up to date.");
}

// Branches were added later, so they have their own marker for existing databases.
if (!(await isSeeded("seeded:branches"))) {
  await db.batch([...seedBranches.map((b, sort) => insert("branches", { ...b, sort })), markSeeded("seeded:branches")], "write");
}
