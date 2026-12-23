"use server";

import { randomUUID } from "node:crypto";
import type { InValue } from "@libsql/client";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { verifyPassword } from "../auth/password.ts";
import { endSession, requireAdmin, startSession } from "../auth/session.ts";
import { CONTENT_TAG } from "../content.ts";
import { db, dbIsReadOnly } from "../db/client.ts";
import { clientIp, withinLimit } from "../rate-limit.ts";
import { isResource, isSettingsKey, resources, settingsForms } from "./resources.ts";
import { parseFields, slugify, type FieldErrors } from "./validation.ts";

export type FormResult = { ok: boolean; message: string; errors?: FieldErrors };

const invalid = (errors: FieldErrors): FormResult => ({ ok: false, message: "Check the highlighted fields.", errors });

export async function login(_: string | null, formData: FormData): Promise<string | null> {
  if (dbIsReadOnly) return "Connect an online database first: set DATABASE_URL and DATABASE_AUTH_TOKEN in Vercel, then redeploy.";

  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(formData.get("password") ?? "").slice(0, 500);

  const allowed =
    (await withinLimit(`login:${await clientIp()}`, 10, 15)) && (await withinLimit(`login:${email}`, 20, 15));
  if (!allowed) return "Too many attempts. Wait 15 minutes and try again.";

  const { rows } = await db.execute({ sql: "SELECT id, passwordHash FROM admins WHERE email = ?", args: [email] });
  if (!(await verifyPassword(password, rows[0] ? String(rows[0].passwordHash) : null))) {
    return "That email and password don't match.";
  }
  await startSession(String(rows[0].id));
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

const toColumn = (value: unknown): InValue => {
  if (typeof value === "boolean") return Number(value);
  return typeof value === "object" && value !== null ? JSON.stringify(value) : (value as InValue);
};

/** Creates the item when id is null, otherwise updates it. */
export async function saveItem(resource: string, id: string | null, formData: FormData): Promise<FormResult> {
  await requireAdmin();
  if (!isResource(resource)) return { ok: false, message: "Unknown content type." };

  const { data, errors } = parseFields(resources[resource].fields, formData);
  if (!data) return invalid(errors);

  if ("slug" in data) {
    data.slug ||= slugify(String(data.name));
    if (!data.slug) return invalid({ slug: "Enter a web address using letters a to z or numbers." });
    const clash = await db.execute({ sql: `SELECT 1 FROM ${resource} WHERE slug = ? AND id <> ?`, args: [String(data.slug), id ?? ""] });
    if (clash.rows.length > 0) return invalid({ slug: "Another item already uses this address." });
  }
  if (data.categoryId) {
    const found = await db.execute({ sql: "SELECT 1 FROM categories WHERE id = ?", args: [String(data.categoryId)] });
    if (found.rows.length === 0) return invalid({ categoryId: "Choose a category from the list." });
  }

  // Column names come from the resource definition, never from the request.
  const now = new Date().toISOString();
  const columns = Object.keys(data);
  const values = Object.values(data).map(toColumn);
  if (id) {
    const result = await db.execute({
      sql: `UPDATE ${resource} SET ${columns.map((c) => `${c} = ?`).join(", ")}, updatedAt = ? WHERE id = ?`,
      args: [...values, now, id],
    });
    if (result.rowsAffected === 0) return { ok: false, message: "This item no longer exists." };
  } else {
    await db.execute({
      sql: `INSERT INTO ${resource} (id, createdAt, updatedAt, ${columns.join(", ")}) VALUES (?, ?, ?, ${columns.map(() => "?").join(", ")})`,
      args: [randomUUID(), now, now, ...values],
    });
  }
  updateTag(CONTENT_TAG);
  redirect(`/admin/${resource}`);
}

export async function setStatus(resource: string, id: string, status: string): Promise<FormResult> {
  await requireAdmin();
  if (!isResource(resource) || !["draft", "published"].includes(status)) return { ok: false, message: "That change isn't possible." };
  await db.execute({ sql: `UPDATE ${resource} SET status = ?, updatedAt = ? WHERE id = ?`, args: [status, new Date().toISOString(), id] });
  updateTag(CONTENT_TAG);
  return { ok: true, message: status === "published" ? "Published." : "Hidden from visitors." };
}

export async function deleteItem(resource: string, id: string): Promise<FormResult> {
  await requireAdmin();
  if (!isResource(resource)) return { ok: false, message: "Unknown content type." };
  if (resource === "categories") {
    const used = await db.execute({ sql: "SELECT COUNT(*) AS n FROM products WHERE categoryId = ?", args: [id] });
    const count = Number(used.rows[0].n);
    if (count > 0) return { ok: false, message: `${count} product${count === 1 ? " uses" : "s use"} this category. Move them to another category first.` };
  }
  await db.execute({ sql: `DELETE FROM ${resource} WHERE id = ?`, args: [id] });
  updateTag(CONTENT_TAG);
  return { ok: true, message: "Deleted." };
}

export async function saveSettings(group: string, formData: FormData): Promise<FormResult> {
  await requireAdmin();
  if (!isSettingsKey(group)) return { ok: false, message: "Unknown settings." };
  const { data, errors } = parseFields(settingsForms[group].fields, formData);
  if (!data) return invalid(errors);
  await db.execute({
    sql: "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value",
    args: [group, JSON.stringify(data)],
  });
  updateTag(CONTENT_TAG);
  return { ok: true, message: "Saved. The site is up to date." };
}

/** Re-encodes every upload, which limits its size and strips metadata such as GPS location. */
export async function uploadImage(formData: FormData): Promise<{ url: string } | { error: string }> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a photo to upload." };
  try {
    const data = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 60_000_000 })
      .rotate()
      .resize(2000, 2000, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    const id = randomUUID();
    await db.execute({
      sql: "INSERT INTO media (id, mime, data, createdAt) VALUES (?, 'image/webp', ?, ?)",
      args: [id, new Uint8Array(data), new Date().toISOString()],
    });
    return { url: `/media/${id}` };
  } catch (error) {
    console.error("Image upload failed", error);
    return { error: "This file couldn't be read as a photo. Use JPG, PNG or WebP." };
  }
}

export async function setInquiryStatus(id: string, status: string): Promise<FormResult> {
  await requireAdmin();
  if (!["new", "contacted", "closed"].includes(status)) return { ok: false, message: "Unknown status." };
  await db.execute({ sql: "UPDATE inquiries SET status = ? WHERE id = ?", args: [status, id] });
  refresh();
  return { ok: true, message: "Updated." };
}

export async function deleteInquiry(id: string): Promise<FormResult> {
  await requireAdmin();
  await db.execute({ sql: "DELETE FROM inquiries WHERE id = ?", args: [id] });
  refresh();
  return { ok: true, message: "Deleted." };
}
