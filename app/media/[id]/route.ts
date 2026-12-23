import { db } from "@/lib/db/client";

/** Serves photos uploaded in the admin. Ids are never reused, so responses never go stale. */
export async function GET(_: Request, { params }: RouteContext<"/media/[id]">) {
  const { id } = await params;
  const { rows } = await db.execute({ sql: "SELECT mime, data FROM media WHERE id = ?", args: [id] });
  if (!rows[0]) return new Response("Not found", { status: 404 });
  return new Response(rows[0].data as ArrayBuffer, {
    headers: {
      "Content-Type": String(rows[0].mime),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
