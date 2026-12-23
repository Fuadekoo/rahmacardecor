import { Phone } from "lucide-react";
import { Suspense } from "react";
import { getSettings, SHOW_DRAFTS } from "@/lib/content";
import { phoneHref } from "@/lib/format";
import { generalMessage } from "@/lib/whatsapp";
import { Brand } from "./brand";
import { MobileNav } from "./mobile-nav";
import { NavLinks, StaticNavLinks } from "./nav-links";
import { WhatsAppButton } from "./whatsapp";

export async function Header() {
  const { business } = await getSettings();
  return (
    <>
      {SHOW_DRAFTS && (
        <aside aria-label="Preview notice" className="bg-brand px-4 py-1.5 text-center text-sm font-medium text-ink">
          Preview: this site is showing unconfirmed draft content.
        </aside>
      )}
      <header className="on-ink sticky top-0 z-40 border-b border-white/10">
        <div className="wrap-page flex h-18 items-center justify-between gap-8">
          <Brand />
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-9">
            <Suspense fallback={<StaticNavLinks />}>
              <NavLinks />
            </Suspense>
          </nav>
          <div className="hidden items-center gap-6 lg:flex">
            {business.phone && (
              <a href={phoneHref(business.phone)} className="flex items-center gap-2 text-[0.9375rem] font-medium hover:text-brand">
                <Phone className="size-4" aria-hidden="true" /> {business.phone}
              </a>
            )}
            <WhatsAppButton message={generalMessage} label="WhatsApp" fallbackLabel="Get in touch" className="h-10 px-4 text-[0.9375rem]" />
          </div>
          <MobileNav>
            <WhatsAppButton message={generalMessage} fallbackLabel="Get in touch" className="w-full" />
          </MobileNav>
        </div>
      </header>
    </>
  );
}
