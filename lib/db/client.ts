import { mkdirSync } from "node:fs";
import { createClient, type Client } from "@libsql/client";

/**
 * A local SQLite file by default. Set DATABASE_URL (and DATABASE_AUTH_TOKEN)
 * to a hosted libSQL/Turso database when deploying somewhere without a
 * persistent disk.
 */
const url = process.env.DATABASE_URL || "file:./data/rahma.db";

const globalForDb = globalThis as unknown as { rahmaDb?: Client };

function connect(): Client {
  if (url === "file:./data/rahma.db") mkdirSync("data", { recursive: true });
  return createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
}

export const db = (globalForDb.rahmaDb ??= connect());
