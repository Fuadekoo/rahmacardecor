import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminForm } from "@/components/admin/admin-form";
import { saveItem } from "@/lib/admin/actions";
import { isResource, resources, type Field, type Resource } from "@/lib/admin/resources";
import { toFormValue } from "@/lib/admin/validation";
import { requireAdmin } from "@/lib/auth/session";
import { db } from "@/lib/db/client";

export const metadata: Metadata = { title: "Edit" };

/** Starting values for a new item. */
const blank: Record<string, unknown> = { status: "draft", availability: "ask", kind: "project", sort: 0 };

export default async function ItemPage({ params }: PageProps<"/admin/[resource]/[id]">) {
  await requireAdmin();
  const { resource, id } = await params;
  if (!isResource(resource)) notFound();
  const config: Resource = resources[resource];
  const isNew = id === "new";

  const [item, categories] = await Promise.all([
    isNew ? blank : db.execute({ sql: `SELECT * FROM ${resource} WHERE id = ?`, args: [id] }).then(({ rows }) => rows[0]),
    db.execute("SELECT id, name FROM categories ORDER BY sort, name"),
  ]);
  if (!item) notFound();

  const categoryOptions = Object.fromEntries(categories.rows.map((c) => [String(c.id), String(c.name)]));
  const fields: Field[] = config.fields.map((f) => (f.type === "category" ? { ...f, options: categoryOptions } : f));
  const values = Object.fromEntries(fields.map((f) => [f.name, toFormValue(f, item[f.name])]));

  return (
    <>
      <Link href={`/admin/${resource}`} className="text-sm text-steel hover:underline">Back to {config.title.toLowerCase()}</Link>
      <h1 className="display mt-3 mb-10 text-3xl sm:text-4xl">{isNew ? `Add ${config.singular}` : String(item[config.heading as keyof typeof item])}</h1>
      <AdminForm key={id} fields={fields} values={values} action={saveItem.bind(null, resource, isNew ? null : id)} cancelHref={`/admin/${resource}`} />
    </>
  );
}
