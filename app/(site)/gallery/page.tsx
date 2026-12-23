import type { Metadata } from "next";
import { ContactBand } from "@/components/site/contact-band";
import { Gallery } from "@/components/site/gallery";
import { EmptyState, PageHeader } from "@/components/site/page-parts";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { getGallery } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { generalMessage } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Our work: wrapped, tinted and protected cars",
  description: "Real cars finished by Rahma Car Decor in Addis Ababa: vehicle wraps, paint protection film, window tint and interiors.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const items = await getGallery();
  const projects = items.filter((item) => item.kind === "project");
  const inspiration = items.filter((item) => item.kind === "inspiration");
  return (
    <>
      <PageHeader title={projects.length > 0 ? "Our work" : "Find your look"}>
        {projects.length > 0
          ? "Real cars, finished in our studio in Addis Ababa. Tap a photo for a closer look."
          : "Interiors, lighting and exterior details to spark ideas. See something you like? Send it to us."}
      </PageHeader>
      <div className="wrap-page section-y space-y-20">
        {projects.length > 0 && (
          <section aria-label="Completed projects"><Gallery items={projects} /></section>
        )}
        {inspiration.length > 0 && (
          <section>
            <h2 className="display text-3xl sm:text-4xl">Inspiration</h2>
            <p className="mt-3 mb-8 max-w-xl text-steel">
              Reference photos of styles we like. They show ideas, not our own completed projects.
            </p>
            <Gallery items={inspiration} />
          </section>
        )}
        {items.length === 0 && (
          <EmptyState title="Photos are being prepared" action={<WhatsAppButton message={generalMessage} topic="Examples of your work" />}>
            Ask us for examples of the kind of work you&apos;re interested in.
          </EmptyState>
        )}
      </div>
      <ContactBand />
    </>
  );
}
