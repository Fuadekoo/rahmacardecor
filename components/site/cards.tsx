import Image from "next/image";
import Link from "next/link";
import { getSettings } from "@/lib/content";
import { availabilityLabels, formatPrice } from "@/lib/format";
import type { Product, Service } from "@/lib/types";
import { cn } from "@/lib/utils";

export const productGrid = "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4";

export async function ProductCard({ product }: { product: Product }) {
  const { business } = await getSettings();
  return (
    <article className="reveal group relative">
      <div className="relative aspect-4/5 overflow-hidden rounded-sm bg-muted">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 32vw, 48vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        {product.availability !== "ask" && (
          <span className="absolute top-3 left-3 rounded-sm bg-white px-2 py-1 text-xs font-medium text-ink">
            {availabilityLabels[product.availability]}
          </span>
        )}
      </div>
      <h3 className="mt-4 leading-snug font-semibold sm:text-lg">
        <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 hover:text-brand-deep">
          {product.name}
        </Link>
      </h3>
      <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{product.summary}</p>
      <p className={cn("mt-2 text-sm font-medium", product.price === null && "text-brand-deep")}>
        {formatPrice(product.price, business.currency)}
      </p>
    </article>
  );
}

export function ServiceTile({ service, className, sizes }: { service: Service; className?: string; sizes: string }) {
  return (
    <article className={cn("reveal group on-ink relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-sm", className)}>
      {service.image && (
        <Image
          src={service.image}
          alt=""
          fill
          sizes={sizes}
          className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/5" />
      <div className="p-6 sm:p-8">
        <h3 className="display text-2xl">
          <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0">
            {service.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-md text-silver">{service.summary}</p>
      </div>
    </article>
  );
}
