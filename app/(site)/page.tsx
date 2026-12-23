import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard, productGrid, ServiceTile } from "@/components/site/cards";
import { CategoryIndex } from "@/components/site/category-index";
import { ContactBand } from "@/components/site/contact-band";
import { JsonLd } from "@/components/site/json-ld";
import { LogoFilm } from "@/components/site/logo-film";
import { Paragraphs, ToConfirm } from "@/components/site/page-parts";
import { Seam, Stitch } from "@/components/site/stitch";
import { Button } from "@/components/ui/button";
import { getCategories, getGallery, getProducts, getServices, getSettings, getTestimonials } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import type { BusinessSettings } from "@/lib/types";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getSettings();
  const title = `${business.name}: ${business.tagline}`;
  return { ...pageMetadata({ title, description: business.description, path: "/" }), title: { absolute: title } };
}

/** Only facts the business has supplied are included. */
function businessJsonLd(b: BusinessSettings) {
  return {
    "@type": "AutoBodyShop",
    "@id": absoluteUrl("/#business"),
    name: b.name,
    description: b.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/opengraph.jpg"),
    telephone: b.phone || undefined,
    email: b.email || undefined,
    address:
      b.address || b.city
        ? {
            "@type": "PostalAddress",
            streetAddress: b.address || undefined,
            addressLocality: b.city || undefined,
            addressCountry: b.country || undefined,
          }
        : undefined,
    sameAs: [b.facebook, b.instagram, b.tiktok, b.telegram, b.youtube].filter(Boolean),
  };
}

function SectionHeading({ title, href, link }: { title: string; href?: string; link?: string }) {
  return (
    <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:mb-14">
      <h2 className="display max-w-2xl text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-2 py-1 font-semibold underline decoration-brand decoration-2 underline-offset-6">
          {link} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const [{ business, home }, categories, products, services, gallery, testimonials] = await Promise.all([
    getSettings(), getCategories(), getProducts(), getServices(), getGallery(), getTestimonials(),
  ]);
  const featuredProducts = [...products].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);
  const featuredServices = [...services].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 3);
  const projects = gallery.filter((item) => item.kind === "project");
  const looks = (projects.length > 0 ? projects : gallery).slice(0, 5);

  return (
    <>
      <JsonLd data={businessJsonLd(business)} />

      <section className="on-ink relative isolate flex min-h-[min(calc(100svh-5rem),54rem)] flex-col justify-end overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[52%] overflow-hidden lg:left-auto lg:h-full lg:w-[54%]">
          <Image src={home.heroImage} alt="" fill preload sizes="(min-width: 1024px) 54vw, 100vw" className="lights-on object-cover object-[50%_68%] lg:object-[50%_55%]" />
          <div className="absolute inset-0 bg-linear-to-t from-ink to-transparent to-45% lg:bg-linear-to-r lg:via-ink/40 lg:via-30% lg:to-60%" />
        </div>
        <div className="wrap-page pt-64 pb-28 lg:pt-40 lg:pb-20">
          <h1 className="display max-w-3xl text-[clamp(2.375rem,4.3vw,4.25rem)]">
            {/* One line per sentence where there is room. */}
            {home.heroTitle.split(/(?<=[.!?])\s+/).map((sentence, i) => (
              <span key={sentence} className={cn("rise-in block", i > 0 && "rise-in-1")}>{sentence} </span>
            ))}
          </h1>
          <Stitch onLoad className="mt-7 max-w-md" />
          <div className="mt-7 flex flex-col gap-8">
            <p className="rise-in rise-in-2 max-w-lg text-lg text-silver sm:text-xl">{home.heroText}</p>
            <div className="rise-in rise-in-3 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="xl"><Link href={products.length > 0 ? "/products" : "/gallery"}>{products.length > 0 ? "Explore products" : "See our work"}</Link></Button>
              <Button asChild variant="outline" size="xl" className="border-white/50 bg-ink/30 hover:bg-white hover:text-ink">
                <Link href="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Logo film" className="on-ink pt-10 lg:pt-16">
        <LogoFilm />
      </section>

      {categories.length > 0 && (
        <section className="on-ink section-y">
          <div className="wrap-page">
            <SectionHeading title="Start with the part you want to change" />
            <CategoryIndex categories={categories} />
          </div>
        </section>
      )}
      <Seam />

      {featuredProducts.length > 0 && (
        <section className="section-y">
          <div className="wrap-page">
            <SectionHeading title="Popular products" href="/products" link="See all products" />
            <div className={productGrid}>
              {featuredProducts.map((product, i) => (
                <div key={product.id} className={cn(i === 3 && "md:max-lg:hidden")}><ProductCard product={product} /></div>
              ))}
            </div>
          </div>
        </section>
      )}

      {featuredServices.length > 0 && (
        <section className="section-y bg-mist">
          <div className="wrap-page">
            <SectionHeading title="Work we do on your car" href="/services" link="See all services" />
            <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
              {featuredServices.map((service, i) => (
                <ServiceTile
                  key={service.id}
                  service={service}
                  sizes={i === 0 ? "(min-width: 1024px) 57vw, 100vw" : "(min-width: 1024px) 43vw, 100vw"}
                  className={cn(i === 0 && "lg:row-span-2 lg:min-h-[42rem]")}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {home.why.length > 0 && (
        <section className="section-y">
          <div className="wrap-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h2 className="display text-3xl sm:text-4xl lg:sticky lg:top-28 lg:text-5xl">{home.whyTitle}</h2>
            </div>
            <dl>
              {home.why.map(({ label, value }) => (
                <div key={label} className="reveal grid gap-2 border-t py-7 first:border-t-0 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="text-lg leading-snug font-semibold">{label}</dt>
                  <dd className="text-lg text-steel">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {looks.length > 0 && (
        <>
          <Seam />
          <section className="on-ink section-y">
            <div className="wrap-page">
              <SectionHeading
                title={projects.length > 0 ? "Recent projects" : "Looks worth borrowing"}
                href="/gallery"
                link={projects.length > 0 ? "See all our work" : "Open the gallery"}
              />
              <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
                {looks.map((item, i) => (
                  <li key={item.id} className={cn("reveal relative aspect-square overflow-hidden rounded-sm", i === 0 && "col-span-2 row-span-2")}>
                    <Link href="/gallery" className="group relative block size-full">
                      <Image src={item.image} alt={`${item.title}: ${item.description}`} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover object-[50%_62%] transition-transform duration-700 ease-out group-hover:scale-105" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <Seam />
        </>
      )}

      {testimonials.length > 0 ? (
        <section className="section-y">
          <div className="wrap-page">
            <SectionHeading title="What customers say" />
            <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 6).map((t) => (
                <li key={t.id}>
                  <figure>
                    <Stitch className="mb-6 w-16" />
                    <blockquote className="text-xl leading-relaxed">“{t.quote}”</blockquote>
                    <figcaption className="mt-5">
                      <span className="font-semibold">{t.author}</span>
                      {t.vehicle && <span className="block text-steel">{t.vehicle}</span>}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <div className="wrap-page empty:hidden not-empty:pt-16">
          <ToConfirm>customer testimonials appear here once you add real ones in the admin. Visitors don&apos;t see this note.</ToConfirm>
        </div>
      )}

      <section className="section-y">
        <div className="wrap-page grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative aspect-4/3 overflow-hidden rounded-sm lg:aspect-square">
            <Image src={home.introImage} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_65%]" />
          </div>
          <div>
            <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{home.introTitle}</h2>
            <Paragraphs text={home.introText} className="mt-6 max-w-xl text-lg text-steel" />
            <Button asChild size="xl" className="mt-8"><Link href="/about">About us</Link></Button>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
