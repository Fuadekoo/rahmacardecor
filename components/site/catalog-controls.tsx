"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { catalogHref, sortLabels, type CatalogQuery } from "@/lib/catalog";
import type { Category } from "@/lib/types";

/** Keeps search, category and sort in the URL, so any view can be shared. */
export function CatalogControls({ query, categories }: { query: CatalogQuery; categories: Pick<Category, "slug" | "name">[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Follow changes made elsewhere (a reset link, the back button) without
  // disturbing someone who is still typing.
  useEffect(() => {
    const fields = form.current?.elements;
    for (const name of ["q", "category", "sort"] as const) {
      const control = fields?.namedItem(name) as HTMLInputElement | HTMLSelectElement | null | undefined;
      if (control && control !== document.activeElement) control.value = query[name];
    }
  }, [query]);

  function apply(delay = 0) {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (!form.current) return;
      const data = new FormData(form.current);
      const href = catalogHref({
        q: String(data.get("q")).trim(),
        category: String(data.get("category")),
        sort: String(data.get("sort")),
      });
      startTransition(() => router.replace(href, { scroll: false }));
    }, delay);
  }

  return (
    <form
      ref={form}
      action="/products"
      role="search"
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_16rem_14rem]"
    >
      <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
        <Label htmlFor="catalog-q">Search products</Label>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-steel" aria-hidden="true" />
          <Input id="catalog-q" name="q" type="search" defaultValue={query.q} onChange={() => apply(300)} placeholder="Seat covers, dash camera…" className="pl-9" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="catalog-category">Category</Label>
        <NativeSelect id="catalog-category" name="category" defaultValue={query.category} onChange={() => apply()}>
          <NativeSelectOption value="">All categories</NativeSelectOption>
          {categories.map((c) => (
            <NativeSelectOption key={c.slug} value={c.slug}>{c.name}</NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="catalog-sort">Sort by</Label>
        <NativeSelect id="catalog-sort" name="sort" defaultValue={query.sort} onChange={() => apply()}>
          {Object.entries(sortLabels).map(([value, label]) => (
            <NativeSelectOption key={value} value={value}>{label}</NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
    </form>
  );
}
