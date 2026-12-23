"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  if (images.length === 0) return <div className="aspect-4/5 rounded-sm bg-mist" />;

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-sm bg-mist sm:aspect-5/4 lg:aspect-square">
        <Image src={images[active] ?? images[0]} alt={name} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-pressed={active === i}
                className={cn("block rounded-sm ring-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-ring", active === i && "ring-2 ring-cognac")}
              >
                <Image src={src} alt="" width={160} height={160} className="size-20 rounded-sm object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
