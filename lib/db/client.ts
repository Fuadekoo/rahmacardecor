import { existsSync, mkdirSync } from "node:fs";
import { createClient, type Client } from "@libsql/client";

/**
 * A local SQLite file by default. Set DATABASE_URL (and DATABASE_AUTH_TOKEN)
 * to a hosted libSQL/Turso database when deploying somewhere without a
 * persistent disk.
 */
const url = process.env.DATABASE_URL || "file:./data/rahma.db";

/** Vercel's disk is read-only, so nothing can be saved until a hosted database is connected. */
export const dbIsReadOnly = Boolean(process.env.VERCEL) && url.startsWith("file:");

const globalForDb = globalThis as unknown as { rahmaDb?: Client };

function connect(): Client {
  if (url === "file:./data/rahma.db" && !existsSync("data")) mkdirSync("data", { recursive: true });
  return createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });
}

export const db = (globalForDb.rahmaDb ??= connect());
