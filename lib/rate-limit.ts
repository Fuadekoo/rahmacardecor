import "server-only";
import { headers } from "next/headers";
import { db } from "./db/client.ts";

/** Records an attempt and reports whether the caller is still within the limit. */
export async function withinLimit(key: string, max: number, windowMinutes: number) {
  const now = Date.now();
  const [, , count] = await db.batch(
    [
      { sql: "DELETE FROM attempts WHERE at < ?", args: [now - 24 * 60 * 60_000] },
      { sql: "INSERT INTO attempts (key, at) VALUES (?, ?)", args: [key, now] },
      { sql: "SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND at > ?", args: [key, now - windowMinutes * 60_000] },
    ],
    "write",
  );
  return Number(count.rows[0].n) <= max;
}

export async function clientIp() {
  const list = await headers();
  return list.get("x-forwarded-for")?.split(",")[0].trim() || list.get("x-real-ip") || "unknown";
}
