import Link from "next/link";
import { cn } from "@/lib/utils";

/** Mark: a leather patch with a stitched border, cut from the same cloth as the site. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden="true">
      <rect width="40" height="40" rx="5" fill="var(--cognac)" />
      <rect x="4" y="4" width="32" height="32" rx="2.5" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="4 2.4" />
      <path d="M12.5 29.5v-19h9.4c4 0 6.4 2.1 6.4 5.6 0 2.7-1.5 4.6-4 5.3l4.7 8.1h-5l-4.2-7.6h-3v7.6zm4.3-11h4.6c1.6 0 2.5-.8 2.5-2.2s-.9-2.2-2.5-2.2h-4.6z" fill="var(--ink)" />
    </svg>
  );
}

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex shrink-0 items-center gap-3" aria-label="Rahma Car Decor home">
      <BrandMark />
      <span className="leading-none">
        <span className="display block text-xl">Rahma</span>
        <span className="mt-0.5 block text-[0.8125rem] text-silver">Car Decor</span>
      </span>
    </Link>
  );
}
