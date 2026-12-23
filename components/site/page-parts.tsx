import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site";
import { SHOW_DRAFTS } from "@/lib/content";
import { JsonLd } from "./json-ld";
import { Seam } from "./stitch";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <>
      <div className="on-ink">
        <div className="wrap-page pt-14 pb-16 sm:pt-20 sm:pb-20">
          <h1 className="display max-w-4xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          {children && <div className="mt-5 max-w-2xl text-lg text-silver">{children}</div>}
        </div>
      </div>
      <Seam />
    </>
  );
}

export function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map(({ href, label }, i) => (
            <li key={href} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
              {i === items.length - 1 ? (
                <span aria-current="page" className="text-foreground">{label}</span>
              ) : (
                <Link href={href} className="py-1 hover:text-foreground hover:underline">{label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: items.map(({ href, label }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: label,
            item: absoluteUrl(href),
          })),
        }}
      />
    </>
  );
}

/** Marks information the business still has to supply. Only ever rendered in preview. */
export function ToConfirm({ children }: { children: ReactNode }) {
  if (!SHOW_DRAFTS) return null;
  return (
    <p className="rounded-sm border border-dashed border-cognac px-4 py-3 text-sm text-muted-foreground">
      <strong className="font-semibold text-foreground">To confirm:</strong> {children}
    </p>
  );
}

export function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-sm bg-mist px-6 py-16 text-center">
      <h2 className="display text-2xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-steel">{children}</p>
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}

export function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className}>
      {text.split(/\n\s*\n/).map((paragraph, i) => (
        <p key={i} className="whitespace-pre-line not-first:mt-4">{paragraph}</p>
      ))}
    </div>
  );
}
