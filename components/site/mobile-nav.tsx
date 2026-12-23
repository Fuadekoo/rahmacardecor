"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav } from "@/lib/site";
import { Brand } from "./brand";

export function MobileNav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label="Open menu">
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent className="on-ink w-[88vw] gap-0 overflow-y-auto border-border p-6 sm:max-w-md">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Main navigation</SheetDescription>
        <Brand onClick={close} />
        <nav aria-label="Mobile" className="mt-10 flex flex-col">
          {[{ href: "/", label: "Home" }, ...mainNav].map(({ href, label }) => (
            <Link key={href} href={href} onClick={close} className="display border-b py-4 text-2xl transition-colors hover:text-cognac">
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-8" onClick={close}>{children}</div>
      </SheetContent>
    </Sheet>
  );
}
