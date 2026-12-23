import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard, productGrid } from "@/components/site/cards";
import { CatalogControls } from "@/components/site/catalog-controls";
import { EmptyState, PageHeader } from "@/components/site/page-parts";
import { ProductGridSkeleton } from "@/components/site/skeletons";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { Button } from "@/components/ui/button";
import { filterProducts, parseCatalogQuery } from "@/lib/catalog";
import { getCategories, getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { generalMessage } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Car accessories and products",
  description: "Browse seat covers, steering wheel covers, floor mats, LED lighting, car electronics and more from Rahma Car Decor.",
  path: "/products",
});

async function Catalog({ searchParams }: Pick<PageProps<"/products">, "searchParams">) {
  const [params, products, categories] = await Promise.all([searchParams, getProducts(), getCategories()]);

  if (products.length === 0) {
    return (
      <EmptyState title="The online catalogue is on its way" action={<WhatsAppButton message={generalMessage} topic="Product question" />}>
        Tell us what you need and which car it is for. We&apos;ll let you know what we can offer.
      </EmptyState>
    );
  }

  const query = parseCatalogQuery(params);
  const found = filterProducts(products, query);
  return (
    <>
      <CatalogControls query={query} categories={categories.map(({ slug, name }) => ({ slug, name }))} />
      <p role="status" className="mt-8 mb-6 text-steel">
        {found.length} {found.length === 1 ? "product" : "products"}
        {query.q && ` for “${query.q}”`}
      </p>
      {found.length > 0 ? (
        <div className={productGrid}>
          {found.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <EmptyState title="Nothing matches that search" action={<Button asChild variant="outline" size="xl"><Link href="/products">Show all products</Link></Button>}>
          Try fewer words or another category. If you can&apos;t find it here, ask us and we&apos;ll look into it.
        </EmptyState>
      )}
    </>
  );
}

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <>
      <PageHeader title="Products">
        Accessories for the cabin, the bodywork and everything in between. Ask about any item and we&apos;ll check it suits your car.
      </PageHeader>
      <div className="wrap-page py-14 lg:py-20">
        <h2 className="sr-only">Catalogue</h2>
        <Suspense fallback={<ProductGridSkeleton />}>
          <Catalog searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
