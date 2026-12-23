import type { Metadata } from "next";
import { InquiryActions } from "@/components/admin/row-actions";
import { requireAdmin } from "@/lib/auth/session";
import { db } from "@/lib/db/client";
import { phoneHref } from "@/lib/format";

export const metadata: Metadata = { title: "Inquiries" };

export default async function InquiriesPage() {
  await requireAdmin();
  const { rows } = await db.execute("SELECT * FROM inquiries ORDER BY status = 'closed', createdAt DESC LIMIT 200");
  return (
    <>
      <h1 className="display text-3xl sm:text-4xl">Inquiries</h1>
      <p className="mt-2 text-steel">Messages sent through the contact form. The latest 200 are shown.</p>
      {rows.length === 0 ? (
        <p className="mt-10 rounded-sm bg-mist px-6 py-14 text-center text-steel">No inquiries yet.</p>
      ) : (
        <ul className="mt-10 border-t">
          {rows.map((row) => {
            const { id, name, phone, email, vehicle, topic, message, status, createdAt } = Object.fromEntries(
              Object.entries(row).map(([key, value]) => [key, String(value ?? "")]),
            );
            return (
              <li key={id} className="grid gap-4 border-b py-6 lg:grid-cols-[1fr_auto]">
                <div className="min-w-0">
                  <h2 className="font-semibold">{name}</h2>
                  <p className="mt-1 flex flex-wrap gap-x-5 text-sm">
                    <a href={phoneHref(phone)} className="underline">{phone}</a>
                    {email && <a href={`mailto:${email}`} className="underline">{email}</a>}
                    <time dateTime={createdAt} className="text-steel">{createdAt.slice(0, 16).replace("T", " ")} UTC</time>
                  </p>
                  {(topic || vehicle) && <p className="mt-3 text-sm text-steel">{[topic, vehicle].filter(Boolean).join(", ")}</p>}
                  <p className="mt-2 max-w-2xl break-words whitespace-pre-line">{message}</p>
                </div>
                <InquiryActions id={id} name={name} status={status} />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
