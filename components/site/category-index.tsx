"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

/** A large-type index. On wide screens the photo follows the hovered or focused row. */
export function CategoryIndex({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <ul className="border-t">
        {categories.map((category, i) => (
          <li key={category.id} className="border-b">
            <Link
              href={`/products/category/${category.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group flex items-center gap-4 py-3 lg:py-4"
            >
              {category.image && (
                <Image src={category.image} alt="" width={96} height={96} className="size-14 rounded-sm object-cover lg:hidden" />
              )}
              <span className={cn("display flex-1 text-lg transition-colors sm:text-2xl lg:text-[1.75rem]", active === i ? "lg:text-foreground" : "lg:text-muted-foreground")}>
                {category.name}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className={cn("size-5 text-cognac transition-opacity lg:size-6", active === i ? "lg:opacity-100" : "lg:opacity-0")}
              />
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-4/5 max-h-[42rem] w-full overflow-hidden rounded-sm">
          {categories.map(
            (category, i) =>
              category.image && (
                <Image
                  key={category.id}
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 1px"
                  className={cn("object-cover transition-opacity duration-500", active === i ? "opacity-100" : "opacity-0")}
                />
              ),
          )}
          <p className="on-ink absolute bottom-0 left-0 max-w-[85%] rounded-tr-sm p-5 text-silver">
            {categories[active]?.description}
          </p>
        </div>
      </div>
    </div>
  );
}
