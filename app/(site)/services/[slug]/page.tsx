import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ServiceTile } from "@/components/site/cards";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs, PageHeader, Paragraphs } from "@/components/site/page-parts";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { getServices } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { staticSlugs } from "@/lib/static-slugs";
import { serviceMessage } from "@/lib/whatsapp";

type Props = PageProps<"/services/[slug]">;

// Items added after the build render on their first visit, then stay cached.
export const instant = false;

export const generateStaticParams = async () => staticSlugs(await getServices());

async function findService(params: Props["params"]) {
  const { slug } = await params;
  return (await getServices()).find((s) => s.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await findService(params);
  return pageMetadata({
    title: service.name,
    description: service.summary || service.description.slice(0, 155),
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  const others = (await getServices()).filter((s) => s.id !== service.id).slice(0, 3);
  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.name,
          description: service.summary || service.description,
          image: service.image ? absoluteUrl(service.image) : undefined,
          url: absoluteUrl(`/services/${service.slug}`),
          provider: { "@type": "AutoPartsStore", "@id": absoluteUrl("/#business"), name: "Rahma Car Decor" },
        }}
      />
      <PageHeader title={service.name}>{service.summary}</PageHeader>
      <div className="wrap-page pt-10 pb-24">
        <Breadcrumbs items={[{ href: "/services", label: "Services" }, { href: `/services/${service.slug}`, label: service.name }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          {service.image && (
            <div className="relative aspect-3/2 self-start overflow-hidden rounded-sm bg-mist">
              <Image src={service.image} alt={service.name} fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          )}
          <div>
            <Paragraphs text={service.description} className="text-lg leading-relaxed" />
            {service.benefits.length > 0 && (
              <>
                <h2 className="mt-8 text-lg font-semibold">What you can expect</h2>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3">
                      <Check className="mt-0.5 size-5 shrink-0 text-cognac-deep" aria-hidden="true" /> {benefit}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <WhatsAppButton message={(b) => serviceMessage(b, service.name)} topic={service.name} className="mt-9" />
          </div>
        </div>
        {others.length > 0 && (
          <section className="mt-24">
            <h2 className="display mb-10 text-3xl sm:text-4xl">Other services</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {others.map((s) => <ServiceTile key={s.id} service={s} sizes="(min-width: 768px) 33vw, 100vw" />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
