import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/site/contact-form";
import { socialLinks } from "@/components/site/footer";
import { PageHeader, ToConfirm } from "@/components/site/page-parts";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/content";
import { phoneHref } from "@/lib/format";
import { pageMetadata } from "@/lib/site";
import { generalMessage } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact Rahma Car Decor in Addis Ababa about wraps, paint protection film, window tint, interiors and accessories.",
  path: "/contact",
});

async function PrefilledForm({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const { topic } = await searchParams;
  return <ContactForm topic={typeof topic === "string" ? topic.slice(0, 120) : ""} />;
}

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { business } = await getSettings();
  const address = [business.address, business.city, business.country].filter(Boolean).join(", ");
  const mapQuery = business.mapQuery || (business.address && address);
  const socials = socialLinks(business);
  const missing = [
    !business.whatsapp && "WhatsApp number",
    !business.phone && "phone number",
    !business.address && "street address or map location",
    business.hours.length === 0 && "opening hours",
    socials.length === 0 && "social media links",
  ].filter(Boolean);

  const details = [
    business.phone && { label: "Phone", body: <a href={phoneHref(business.phone)} className="hover:text-brand-deep hover:underline">{business.phone}</a> },
    business.whatsapp && { label: "WhatsApp", body: business.whatsapp },
    business.email && { label: "Email", body: <a href={`mailto:${business.email}`} className="break-all hover:text-brand-deep hover:underline">{business.email}</a> },
    address && { label: "Address", body: address },
    business.hours.length > 0 && {
      label: "Opening hours",
      body: (
        <ul className="space-y-1">
          {business.hours.map(({ label, value }) => (
            <li key={label} className="flex max-w-sm justify-between gap-6"><span>{label}</span><span className="text-steel">{value}</span></li>
          ))}
        </ul>
      ),
    },
    socials.length > 0 && {
      label: "Follow us",
      body: (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socials.map(({ href, label }) => (
            <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-brand decoration-2 underline-offset-4">{label}</a></li>
          ))}
        </ul>
      ),
    },
  ].filter((d) => !!d);

  return (
    <>
      <PageHeader title="Let's talk about your car">
        The more we know, the better we can help. Include the make, model and year.
      </PageHeader>
      <div className="wrap-page section-y grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-24">
        <section>
          <h2 className="display mb-8 text-3xl">Send a message</h2>
          <Suspense fallback={<ContactForm topic="" />}>
            <PrefilledForm searchParams={searchParams} />
          </Suspense>
        </section>
        <section className="space-y-8">
          {business.whatsapp && (
            <div className="rounded-sm bg-mist p-6 sm:p-8">
              <h2 className="display text-2xl">Prefer to chat?</h2>
              <p className="mt-2 mb-6 text-steel">WhatsApp is the easiest way to share photos of your car.</p>
              <WhatsAppButton message={generalMessage} label="Chat on WhatsApp" />
            </div>
          )}
          {details.length > 0 && (
            <dl className="space-y-6">
              {details.map(({ label, body }) => (
                <div key={label} className="border-t pt-5">
                  <dt className="text-sm font-semibold text-brand-deep">{label}</dt>
                  <dd className="mt-1.5 text-lg">{body}</dd>
                </div>
              ))}
            </dl>
          )}
          <Button asChild variant="outline" size="xl"><Link href="/branches">See all branches</Link></Button>
          {missing.length > 0 && (
            <ToConfirm>{missing.join(", ")}. Add these in Admin, Business details. Visitors don&apos;t see this note.</ToConfirm>
          )}
          {details.length === 0 && (
            <div className="border-t pt-5">
              <h2 className="text-lg font-semibold">What helps us answer quickly</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-steel">
                <li>Your car&apos;s make, model and year</li>
                <li>The product or service you&apos;re interested in</li>
                <li>Any colour or style you already have in mind</li>
              </ul>
            </div>
          )}
        </section>
      </div>
      {mapQuery && (
        <section aria-label="Location" className="wrap-page pb-24">
          <iframe
            title={`Map showing ${business.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-96 w-full rounded-sm border"
          />
          <Button asChild variant="outline" size="xl" className="mt-4">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noopener noreferrer">Get directions</a>
          </Button>
        </section>
      )}
    </>
  );
}
