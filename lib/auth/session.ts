import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "../db/client.ts";

const COOKIE = "rahma_admin";
const DAYS = 7;

/** Only a hash is stored, so a leaked database does not leak usable sessions. */
const hash = (token: string) => createHash("sha256").update(token).digest("hex");

export async function startSession(adminId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = Date.now() + DAYS * 24 * 60 * 60_000;
  await db.batch(
    [
      { sql: "DELETE FROM sessions WHERE expiresAt < ?", args: [Date.now()] },
      { sql: "INSERT INTO sessions (tokenHash, adminId, expiresAt) VALUES (?, ?, ?)", args: [hash(token), adminId, expiresAt] },
    ],
    "write",
  );
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db.execute({ sql: "DELETE FROM sessions WHERE tokenHash = ?", args: [hash(token)] });
  jar.delete(COOKIE);
}

export const getAdmin = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  await io(); // the expiry check below must use the time of this request
  const { rows } = await db.execute({
    sql: `SELECT admins.id, admins.email FROM sessions JOIN admins ON admins.id = sessions.adminId
          WHERE sessions.tokenHash = ? AND sessions.expiresAt > ?`,
    args: [hash(token), Date.now()],
  });
  return rows[0] ? { id: String(rows[0].id), email: String(rows[0].email) } : null;
});

/** Call this in every admin page and at the top of every admin action. */
export async function requireAdmin() {
  return (await getAdmin()) ?? redirect("/admin/login");
}
