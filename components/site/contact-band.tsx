import { getSettings } from "@/lib/content";
import { generalMessage } from "@/lib/whatsapp";
import { Seam } from "./stitch";
import { WhatsAppButton } from "./whatsapp";

/** The closing call to action, printed on stitched leather. */
export async function ContactBand() {
  const { home } = await getSettings();
  return (
    <section className="bg-brand text-ink">
      <div className="[--stitch:var(--ink)]"><Seam /></div>
      <div className="wrap-page grid items-end gap-8 py-20 lg:grid-cols-[1fr_auto] lg:py-24">
        <div>
          <h2 className="reveal display text-4xl sm:text-5xl lg:text-6xl">{home.ctaTitle}</h2>
          <p className="mt-4 max-w-xl text-lg">{home.ctaText}</p>
        </div>
        <WhatsAppButton message={generalMessage} label="Start a WhatsApp chat" className="h-14 bg-ink px-8 text-white hover:bg-graphite" />
      </div>
    </section>
  );
}
