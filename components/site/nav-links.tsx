"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

function Links({ pathname }: { pathname?: string }) {
  return mainNav.map(({ href, label }) => {
    const active = pathname === href || pathname?.startsWith(`${href}/`);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className="group relative py-2 text-[0.9375rem] font-medium text-silver transition-colors hover:text-white aria-[current=page]:text-white"
      >
        {label}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 overflow-hidden">
          <span
            className={cn(
              "stitch block origin-left transition-[clip-path] duration-300",
              active ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)]",
            )}
          />
        </span>
      </Link>
    );
  });
}

export const StaticNavLinks = () => <Links />;

export function NavLinks() {
  return <Links pathname={usePathname()} />;
}
