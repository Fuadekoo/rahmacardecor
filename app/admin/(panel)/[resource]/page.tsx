import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ItemActions } from "@/components/admin/row-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { isResource, resources, type Resource } from "@/lib/admin/resources";
import { requireAdmin } from "@/lib/auth/session";
import { db } from "@/lib/db/client";
import type { Status } from "@/lib/types";

type Props = PageProps<"/admin/[resource]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { resource } = await params;
  return { title: isResource(resource) ? resources[resource].title : "Not found" };
}

function thumbnail(value: unknown) {
  const text = String(value ?? "");
  return text.startsWith("[") ? ((JSON.parse(text) as string[])[0] ?? "") : text;
}

export default async function ResourcePage({ params }: Props) {
  await requireAdmin();
  const { resource } = await params;
  if (!isResource(resource)) notFound();
  const config: Resource = resources[resource];
  const { rows } = await db.execute(`SELECT * FROM ${resource} ORDER BY sort, ${config.heading}`);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-3xl sm:text-4xl">{config.title}</h1>
          <p className="mt-2 max-w-xl text-steel">{config.intro}</p>
        </div>
        <Button asChild size="xl"><Link href={`/admin/${resource}/new`}>Add {config.singular}</Link></Button>
      </div>
      {rows.length === 0 ? (
        <p className="mt-10 rounded-sm bg-mist px-6 py-14 text-center text-steel">Nothing here yet. Add your first {config.singular}.</p>
      ) : (
        <ul className="mt-10 border-t">
          {rows.map((row) => {
            const id = String(row.id);
            const label = String(row[config.heading]);
            const status = row.status as Status;
            const src = config.thumbnail ? thumbnail(row[config.thumbnail]) : "";
            return (
              <li key={id} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b py-3">
                {config.thumbnail && (
                  src ? <Image src={src} alt="" width={112} height={112} className="size-14 rounded-sm object-cover" /> : <span className="size-14 rounded-sm bg-mist" />
                )}
                <div className="min-w-48 flex-1">
                  <Link href={`/admin/${resource}/${id}`} className="font-medium hover:underline">{label}</Link>
                  <div className="mt-1"><Badge variant={status === "published" ? "default" : "outline"}>{status === "published" ? "Published" : "Draft"}</Badge></div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button asChild variant="outline"><Link href={`/admin/${resource}/${id}`} aria-label={`Edit ${label}`}>Edit</Link></Button>
                  <ItemActions resource={resource} id={id} label={label} status={status} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
