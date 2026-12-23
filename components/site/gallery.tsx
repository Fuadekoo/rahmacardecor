"use client";

import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

function BeforeAfter({ item }: { item: GalleryItem }) {
  const [split, setSplit] = useState(50);
  return (
    <div className="absolute inset-0">
      <Image src={item.image} alt={`${item.title}, after`} fill sizes="100vw" className="object-contain" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
        <Image src={item.beforeImage} alt={`${item.title}, before`} fill sizes="100vw" className="bg-ink object-contain" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-brand" style={{ left: `${split}%` }} />
      <span className="absolute top-3 left-3 rounded-sm bg-ink/80 px-2 py-1 text-xs">Before</span>
      <span className="absolute top-3 right-3 rounded-sm bg-ink/80 px-2 py-1 text-xs">After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-x-6 bottom-4 accent-brand"
      />
    </div>
  );
}

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))];
  const shown = filter ? items.filter((item) => item.category === filter) : items;
  const current = open === null ? undefined : shown[open];
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + shown.length) % shown.length));

  return (
    <>
      {categories.length > 1 && (
        <div role="group" aria-label="Filter by type" className="mb-8 flex flex-wrap gap-2">
          {["", ...categories].map((category) => (
            <Button key={category} variant={filter === category ? "default" : "outline"} aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category || "All"}
            </Button>
          ))}
        </div>
      )}
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((item, i) => (
          <li key={item.id} className="reveal aspect-4/5">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block size-full overflow-hidden rounded-sm text-left outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 23vw, (min-width: 768px) 32vw, 48vw" className="object-cover object-[50%_62%] transition-transform duration-700 ease-out group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent to-50% transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white transition-opacity sm:p-4 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                <span>
                  <span className="block text-sm font-semibold sm:text-base">{item.title}</span>{" "}
                  <span className="block text-xs text-silver sm:text-sm">{item.description}</span>
                </span>
                <Expand className="hidden size-4 shrink-0 sm:block" aria-hidden="true" />
              </span>
              {item.beforeImage && (
                <span className="absolute top-3 left-3 rounded-sm bg-brand px-2 py-1 text-xs font-medium text-ink">Before and after</span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={current !== undefined} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        {current && (
          <DialogContent
            className="on-ink flex h-[94dvh] max-w-[96vw] flex-col gap-0 p-0 sm:max-w-[96vw]"
            onKeyDown={(event) => {
              if ((event.target as HTMLElement).matches("input[type=range]")) return;
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
          >
            <div className="relative mt-12 min-h-0 flex-1">
              <p className="absolute inset-0 grid place-items-center text-muted-foreground">Loading photo…</p>
              {current.beforeImage ? (
                <BeforeAfter key={current.id} item={current} />
              ) : (
                <Image key={current.id} src={current.image} alt={current.title} fill sizes="96vw" className="bg-ink object-contain opacity-0 transition-opacity data-loaded:opacity-100" onLoad={(event) => (event.currentTarget.dataset.loaded = "")} />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
              <div className={cn("min-w-0", !current.description && "self-center")}>
                <DialogTitle className="text-lg">{current.title}</DialogTitle>
                <DialogDescription className={cn("mt-1", !current.description && "sr-only")}>
                  {current.description || `Photo ${(open ?? 0) + 1} of ${shown.length}`}
                </DialogDescription>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button variant="secondary" size="icon" onClick={() => step(-1)} aria-label="Previous photo"><ChevronLeft className="size-5" /></Button>
                <Button variant="secondary" size="icon" onClick={() => step(1)} aria-label="Next photo"><ChevronRight className="size-5" /></Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
