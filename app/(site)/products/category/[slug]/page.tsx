import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard, productGrid } from "@/components/site/cards";
import { ContactBand } from "@/components/site/contact-band";
import { Breadcrumbs, EmptyState, PageHeader } from "@/components/site/page-parts";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { getCategories, getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { staticSlugs } from "@/lib/static-slugs";
import { serviceMessage } from "@/lib/whatsapp";

type Props = PageProps<"/products/category/[slug]">;

// Items added after the build render on their first visit, then stay cached.
export const instant = false;

export const generateStaticParams = async () => staticSlugs(await getCategories());

async function findCategory(params: Props["params"]) {
  const { slug } = await params;
  return (await getCategories()).find((c) => c.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await findCategory(params);
  return pageMetadata({
    title: category.name,
    description: category.description || `${category.name} from Rahma Car Decor.`,
    path: `/products/category/${category.slug}`,
    image: category.image,
  });
}

export default async function CategoryPage({ params }: Props) {
  const category = await findCategory(params);
  const products = (await getProducts()).filter((p) => p.category?.slug === category.slug);
  return (
    <>
      <PageHeader title={category.name}>{category.description}</PageHeader>
      <div className="wrap-page pt-10 pb-20">
        <Breadcrumbs
          items={[
            { href: "/products", label: "Products" },
            { href: `/products/category/${category.slug}`, label: category.name },
          ]}
        />
        <div className="mt-10">
          {products.length > 0 ? (
            <div className={productGrid}>
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <EmptyState title="Ask us what's available" action={<WhatsAppButton topic={category.name} message={(b) => serviceMessage(b, category.name)} />}>
              Items in this category aren&apos;t listed online yet. Tell us your car&apos;s make, model and year and we&apos;ll help.
            </EmptyState>
          )}
        </div>
      </div>
      <ContactBand />
    </>
  );
}
