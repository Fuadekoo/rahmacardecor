import type { Metadata } from "next";
import { BranchList } from "@/components/site/branch-list";
import { ContactBand } from "@/components/site/contact-band";
import { JsonLd } from "@/components/site/json-ld";
import { withOrderLinks } from "@/components/site/order-button";
import { EmptyState, PageHeader, ToConfirm } from "@/components/site/page-parts";
import { WhatsAppButton } from "@/components/site/whatsapp";
import { getBranches, getSettings } from "@/lib/content";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import { generalMessage } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Our branches",
  description: "Find your nearest Rahma Car Decor branch: locations, directions, phone numbers and opening hours.",
  path: "/branches",
});

export default async function BranchesPage() {
  const [branches, { business }] = await Promise.all([getBranches(), getSettings()]);
  const unpinned = branches.filter((b) => !b.location).map((b) => b.name);
  return (
    <>
      {branches.map((b) => (
        <JsonLd
          key={b.id}
          data={{
            "@type": "AutoBodyShop",
            name: `${business.name}, ${b.name}`,
            url: absoluteUrl("/branches"),
            image: absoluteUrl("/opengraph.jpg"),
            telephone: b.phone || business.phone || undefined,
            address: { "@type": "PostalAddress", streetAddress: b.address || undefined, addressLocality: b.city || undefined, addressCountry: business.country || undefined },
            geo: b.location ? { "@type": "GeoCoordinates", latitude: b.location.lat, longitude: b.location.lng } : undefined,
            parentOrganization: { "@id": absoluteUrl("/#business") },
          }}
        />
      ))}
      <PageHeader title="Find your nearest branch">Choose a branch to order, get directions or call.</PageHeader>
      <div className="wrap-page section-y space-y-8">
        <h2 className="sr-only">All branches</h2>
        {branches.length > 0 ? (
          <BranchList branches={withOrderLinks(branches, business, generalMessage(business))} orderLabel="Order on WhatsApp" />
        ) : (
          <EmptyState title="Ask us where to come" action={<WhatsAppButton message={generalMessage} topic="Branch locations" />}>
            Send us a message and we&apos;ll point you to the right place in {business.city || "town"}.
          </EmptyState>
        )}
        {unpinned.length > 0 && (
          <ToConfirm>the map pin for {unpinned.join(" and ")}. “Find my nearest branch” appears once two branches have one. Add it in Admin, Branches. Visitors don&apos;t see this note.</ToConfirm>
        )}
      </div>
      <ContactBand />
    </>
  );
}
