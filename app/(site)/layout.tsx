import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { WhatsAppIcon } from "@/components/site/whatsapp";
import { getSettings } from "@/lib/content";
import { generalMessage, whatsappUrl } from "@/lib/whatsapp";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { business } = await getSettings();
  const chat = whatsappUrl(business.whatsapp, generalMessage(business));
  return (
    <>
      <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-sm bg-white px-4 py-2 font-medium text-ink focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      {chat && (
        <aside aria-label="WhatsApp">
        <a
          href={chat}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="ring-twice fixed right-4 bottom-4 isolate z-30 grid size-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon className="size-7" />
        </a>
        </aside>
      )}
    </>
  );
}
