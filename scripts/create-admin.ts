/**
 * Creates an admin account, or resets the password of an existing one.
 *   npm run admin:create -- owner@example.com
 * The password is asked for, or read from ADMIN_PASSWORD when set.
 */
import { randomUUID } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { hashPassword } from "../lib/auth/password.ts";
import { db } from "../lib/db/client.ts";
import { schema } from "../lib/db/schema.ts";

const email = process.argv[2]?.trim().toLowerCase();
if (!email?.includes("@")) {
  console.error("Usage: npm run admin:create -- you@example.com");
  process.exit(1);
}

let password = process.env.ADMIN_PASSWORD;
if (!password) {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  password = await prompt.question("Password (at least 12 characters, shown as you type): ");
  prompt.close();
}
if (password.length < 12) {
  console.error("The password must be at least 12 characters.");
  process.exit(1);
}

await db.batch(schema, "write");
await db.execute({
  sql: `INSERT INTO admins (id, email, passwordHash, createdAt) VALUES (?, ?, ?, ?)
        ON CONFLICT (email) DO UPDATE SET passwordHash = excluded.passwordHash`,
  args: [randomUUID(), email, await hashPassword(password), new Date().toISOString()],
});
// A password change signs out every existing session for that account.
await db.execute({
  sql: "DELETE FROM sessions WHERE adminId = (SELECT id FROM admins WHERE email = ?)",
  args: [email],
});
console.log(`Admin ready: ${email}. Sign in at /admin.`);
