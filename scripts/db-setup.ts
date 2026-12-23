/** Creates the tables and, on a new database, inserts the draft starter catalogue. */
import { randomUUID } from "node:crypto";
import { db } from "../lib/db/client.ts";
import { schema } from "../lib/db/schema.ts";
import { seedCategories, seedGallery, seedProducts, seedServices } from "../lib/db/seed.ts";

await db.batch(schema, "write");

const { rows } = await db.execute("SELECT value FROM meta WHERE key = 'seeded'");
if (rows.length === 0) {
  const now = new Date().toISOString();
  const insert = (table: string, row: Record<string, string | number>) => {
    const full = { id: randomUUID(), ...row, createdAt: now, updatedAt: now };
    const columns = Object.keys(full);
    return {
      sql: `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`,
      args: Object.values(full),
    };
  };
  const categoryIds = new Map(seedCategories.map((c) => [c.slug, randomUUID() as string]));

  await db.batch(
    [
      ...seedCategories.map((c, sort) =>
        insert("categories", { ...c, id: categoryIds.get(c.slug)!, sort }),
      ),
      ...seedProducts.map(({ category, images, specs, featured, ...p }, sort) =>
        insert("products", {
          ...p,
          categoryId: categoryIds.get(category)!,
          images: JSON.stringify(images),
          specs: JSON.stringify(specs),
          featured: Number(featured ?? false),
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
      ...seedGallery.map((g, sort) => insert("gallery", { ...g, kind: "inspiration", sort })),
      { sql: "INSERT INTO meta (key, value) VALUES ('seeded', ?)", args: [now] },
    ],
    "write",
  );
  console.log("Database created with draft starter content.");
} else {
  console.log("Database is up to date.");
}
