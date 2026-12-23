import { Phone } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard, productGrid } from "@/components/site/cards";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs, Paragraphs } from "@/components/site/page-parts";
import { ProductGallery } from "@/components/site/product-gallery";
import { Stitch } from "@/components/site/stitch";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { Button } from "@/components/ui/button";
import { getProducts, getSettings } from "@/lib/content";
import { availabilityLabels, formatPrice, phoneHref } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { staticSlugs } from "@/lib/static-slugs";
import type { Product } from "@/lib/types";
import { productMessage } from "@/lib/whatsapp";

type Props = PageProps<"/products/[slug]">;

// Items added after the build render on their first visit, then stay cached.
export const instant = false;

export const generateStaticParams = async () => staticSlugs(await getProducts());

async function findProduct(params: Props["params"]) {
  const { slug } = await params;
  return (await getProducts()).find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct(params);
  return pageMetadata({
    title: product.name,
    description: product.summary || product.description.slice(0, 155),
    path: `/products/${product.slug}`,
    image: product.images[0],
  });
}

const schemaAvailability: Partial<Record<Product["availability"], string>> = {
  in_stock: "https://schema.org/InStock",
  made_to_order: "https://schema.org/MadeToOrder",
  out_of_stock: "https://schema.org/OutOfStock",
};

export default async function ProductPage({ params }: Props) {
  const product = await findProduct(params);
  const [{ business }, all] = await Promise.all([getSettings(), getProducts()]);
  const others = all.filter((p) => p.id !== product.id);
  const related = [
    ...others.filter((p) => p.category && p.category.slug === product.category?.slug),
    ...others.filter((p) => !p.category || p.category.slug !== product.category?.slug),
  ].slice(0, 4);

  return (
    <div className="wrap-page pt-8 pb-24">
      <JsonLd
        data={{
          "@type": "Product",
          name: product.name,
          description: product.summary || product.description,
          image: product.images.map(absoluteUrl),
          category: product.category?.name,
          offers:
            product.price !== null && business.currency
              ? {
                  "@type": "Offer",
                  url: absoluteUrl(`/products/${product.slug}`),
                  price: product.price,
                  priceCurrency: business.currency,
                  availability: schemaAvailability[product.availability],
                }
              : undefined,
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/products", label: "Products" },
          ...(product.category ? [{ href: `/products/category/${product.category.slug}`, label: product.category.name }] : []),
          { href: `/products/${product.slug}`, label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <ProductGallery key={product.id} images={product.images} name={product.name} />
        <div>
          <h1 className="display text-3xl sm:text-4xl lg:text-5xl">{product.name}</h1>
          <p className="mt-4 text-lg text-steel">{product.summary}</p>
          <Stitch className="mt-7 w-24" />
          <p className="mt-6 text-2xl font-semibold">{formatPrice(product.price, business.currency)}</p>
          <p className="mt-1 text-steel">{availabilityLabels[product.availability]}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <WhatsAppButton message={(b) => productMessage(b, product.name)} topic={product.name} />
            {business.phone && (
              <Button asChild variant="outline" size="xl">
                <a href={phoneHref(business.phone)}><Phone aria-hidden="true" /> Call us</a>
              </Button>
            )}
          </div>
          <Paragraphs text={product.description} className="mt-10 text-lg leading-relaxed" />
          {product.specs.length > 0 && (
            <>
              <h2 className="mt-10 text-lg font-semibold">Specifications</h2>
              <dl className="mt-3 border-t">
                {product.specs.map(({ label, value }) => (
                  <div key={label} className="grid grid-cols-[9rem_1fr] gap-4 border-b py-3">
                    <dt className="text-steel">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="display mb-10 text-3xl sm:text-4xl">You may also like</h2>
          <div className={productGrid}>
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
