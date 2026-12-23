import { Check, Circle } from "lucide-react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getSettings, SHOW_DRAFTS } from "@/lib/content";
import { db } from "@/lib/db/client";

const countAll = ["products", "categories", "services", "gallery", "branches", "testimonials"] as const;

export default async function OverviewPage() {
  await requireAdmin();
  const [settings, stats, recent] = await Promise.all([
    getSettings(),
    db.batch([
      ...countAll.map((t) => `SELECT COUNT(*) AS total, COALESCE(SUM(status = 'published'), 0) AS published FROM ${t}`),
      "SELECT COUNT(*) AS total FROM inquiries WHERE status = 'new'",
    ], "read"),
    db.execute("SELECT id, name, topic, message, status, createdAt FROM inquiries ORDER BY createdAt DESC LIMIT 5"),
  ]);
  const counts = countAll.map((key, i) => ({ key, total: Number(stats[i].rows[0].total), published: Number(stats[i].rows[0].published) }));
  const published = Object.fromEntries(counts.map((c) => [c.key, c.published]));
  const newInquiries = Number(stats[countAll.length].rows[0].total);
  const { business, about } = settings;

  const checklist = [
    { done: !!business.whatsapp, label: "Add your WhatsApp number", href: "/admin/settings/business" },
    { done: !!business.phone, label: "Add your phone number", href: "/admin/settings/business" },
    { done: published.branches > 0, label: "Add map pins and publish your branches", href: "/admin/branches" },
    { done: !!(business.address || business.mapQuery), label: "Add your street address or map location", href: "/admin/settings/business" },
    { done: business.hours.length > 0, label: "Add your opening hours", href: "/admin/settings/business" },
    { done: !!business.currency, label: "Set the currency for prices", href: "/admin/settings/business" },
    { done: published.categories > 0, label: "Publish the categories you sell", href: "/admin/categories" },
    { done: published.products > 0, label: "Check and publish your products", href: "/admin/products" },
    { done: published.services > 0, label: "Check and publish the services you offer", href: "/admin/services" },
    { done: published.gallery > 0, label: "Add photos of your own work", href: "/admin/gallery" },
    { done: !!about.story, label: "Write your story", href: "/admin/settings/about" },
    { done: published.testimonials > 0, label: "Add a real customer testimonial", href: "/admin/testimonials" },
  ];
  const remaining = checklist.filter((item) => !item.done).length;

  return (
    <>
      <h1 className="display text-3xl sm:text-4xl">Overview</h1>
      {SHOW_DRAFTS && (
        <p className="mt-5 max-w-3xl rounded-sm bg-brand px-4 py-3 text-ink">
          Preview mode is on: visitors can see drafts, and search engines are told to stay away. Set SHOW_DRAFT_CONTENT to false before launch.
        </p>
      )}
      <div className="mt-10 grid gap-12 xl:grid-cols-[1.2fr_1fr]">
        <div className="space-y-12">
          <section>
            <h2 className="text-lg font-semibold">
              Recent inquiries {newInquiries > 0 && <span className="ml-2 rounded-sm bg-brand px-2 py-0.5 text-sm">{newInquiries} new</span>}
            </h2>
            {recent.rows.length === 0 ? (
              <p className="mt-3 text-steel">Messages from the contact form will appear here.</p>
            ) : (
              <ul className="mt-3 border-t">
                {recent.rows.map((row) => (
                  <li key={String(row.id)} className="border-b">
                    <Link href="/admin/inquiries" className="block py-3 hover:bg-mist">
                      <span className="font-medium">{String(row.name)}</span>
                      {row.topic ? <span className="text-steel">, {String(row.topic)}</span> : null}
                      <span className="block truncate text-sm text-steel">{String(row.message)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section>
            <h2 className="text-lg font-semibold">Content</h2>
            <ul className="mt-3 border-t">
              {counts.map(({ key, total, published: live }) => (
                <li key={key} className="border-b">
                  <Link href={`/admin/${key}`} className="flex justify-between py-3 hover:bg-mist">
                    <span className="font-medium capitalize">{key}</span>
                    <span className="text-steel tabular-nums">{live} published, {total - live} draft</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section>
          <h2 className="text-lg font-semibold">{remaining === 0 ? "Your site is fully set up" : `${remaining} steps left before launch`}</h2>
          <ul className="mt-3 border-t">
            {checklist.map(({ done, label, href }) => (
              <li key={label} className="border-b">
                <Link href={href} className="flex items-center gap-3 py-3 hover:bg-mist">
                  {done ? <Check className="size-5 text-brand-deep" aria-label="Done" /> : <Circle className="size-5 text-silver" aria-label="To do" />}
                  <span className={done ? "text-steel line-through" : ""}>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
