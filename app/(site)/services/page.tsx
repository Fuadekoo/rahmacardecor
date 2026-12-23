import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/site/contact-band";
import { EmptyState, PageHeader } from "@/components/site/page-parts";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { Button } from "@/components/ui/button";
import { getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { cn } from "@/lib/utils";
import { generalMessage, serviceMessage } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Car decoration and customization services",
  description: "Interior and exterior car decoration, seat cover installation, accessory fitting, lighting and custom interior work by Rahma Car Decor.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeader title="Services">
        Decoration, fitting and customization for your car. Tell us what you want to change and we&apos;ll agree the plan before work begins.
      </PageHeader>
      <div className="wrap-page section-y">
        {services.length === 0 ? (
          <EmptyState title="Tell us what you have in mind" action={<WhatsAppButton message={generalMessage} topic="Service question" />}>
            Our service list is being finalised. Describe the work you want and we&apos;ll tell you how we can help.
          </EmptyState>
        ) : (
          <ul className="space-y-16 lg:space-y-28">
            {services.map((service, i) => (
              <li key={service.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
                <Link href={`/services/${service.slug}`} tabIndex={-1} aria-hidden="true" className={cn("group relative aspect-3/2 overflow-hidden rounded-sm bg-mist", i % 2 === 1 && "lg:order-2")}>
                  {service.image && (
                    <Image src={service.image} alt="" fill preload={i === 0} sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-103" />
                  )}
                </Link>
                <div>
                  <h2 className="display text-3xl sm:text-4xl">
                    <Link href={`/services/${service.slug}`} className="hover:text-cognac-deep">{service.name}</Link>
                  </h2>
                  <p className="mt-4 max-w-lg text-lg text-steel">{service.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-3">
                        <Check className="mt-0.5 size-5 shrink-0 text-cognac-deep" aria-hidden="true" /> {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <WhatsAppButton message={(b) => serviceMessage(b, service.name)} topic={service.name} />
                    <Button asChild variant="outline" size="xl"><Link href={`/services/${service.slug}`} aria-label={`More details about ${service.name}`}>More details</Link></Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <ContactBand />
    </>
  );
}
