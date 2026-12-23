"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/admin", "Overview"],
  ["/admin/inquiries", "Inquiries"],
  ["/admin/products", "Products"],
  ["/admin/categories", "Categories"],
  ["/admin/services", "Services"],
  ["/admin/gallery", "Gallery"],
  ["/admin/branches", "Branches"],
  ["/admin/testimonials", "Testimonials"],
  ["/admin/settings/business", "Business details"],
  ["/admin/settings/home", "Homepage"],
  ["/admin/settings/about", "About page"],
] as const;

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-4 pb-3 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-0">
      {links.map(([href, label]) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className="shrink-0 rounded-sm px-3 py-2.5 text-[0.9375rem] text-silver hover:bg-white/5 hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-white"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
