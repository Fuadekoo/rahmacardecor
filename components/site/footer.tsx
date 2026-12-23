import Link from "next/link";
import { getCategories, getServices, getSettings } from "@/lib/content";
import { phoneHref } from "@/lib/format";
import { mainNav } from "@/lib/site";
import type { BusinessSettings } from "@/lib/types";
import { BrandMark } from "./brand";
import { Seam } from "./stitch";

export function socialLinks(business: BusinessSettings) {
  return (["facebook", "instagram", "tiktok", "telegram", "youtube"] as const)
    .filter((key) => business[key])
    .map((key) => ({
      href: business[key],
      label: { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", telegram: "Telegram", youtube: "YouTube" }[key],
    }));
}

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  if (links.length === 0) return null;
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1 text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Footer() {
  const [{ business }, categories, services] = await Promise.all([getSettings(), getCategories(), getServices()]);
  const socials = socialLinks(business);
  const address = [business.address, business.city, business.country].filter(Boolean).join(", ");

  return (
    <footer className="on-ink">
      <Seam />
      <div className="wrap-page grid grid-cols-2 gap-x-6 gap-y-12 pt-20 pb-12 lg:grid-cols-[1.6fr_1fr_1.2fr_1.2fr]">
        <div className="max-lg:col-span-2">
          <BrandMark className="size-12" />
          <p className="display mt-5 text-2xl">{business.name}</p>
          <p className="mt-2 max-w-xs text-muted-foreground">{business.tagline}</p>
          <address className="mt-6 space-y-1 not-italic">
            {business.phone && <a className="block w-fit py-0.5 hover:text-cognac" href={phoneHref(business.phone)}>{business.phone}</a>}
            {business.email && <a className="block w-fit py-0.5 hover:text-cognac" href={`mailto:${business.email}`}>{business.email}</a>}
            {address && <p className="text-muted-foreground">{address}</p>}
          </address>
        </div>
        <Column title="Explore" links={[...mainNav]} />
        <Column title="Shop" links={categories.slice(0, 6).map((c) => ({ href: `/products/category/${c.slug}`, label: c.name }))} />
        <Column title="Services" links={services.slice(0, 6).map((s) => ({ href: `/services/${s.slug}`, label: s.name }))} />
      </div>
      <div className="border-t">
        <div className="wrap-page flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-sm text-muted-foreground">
          <p>© {business.name}</p>
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-6">
              {socials.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
