import { ExternalLink } from "lucide-react";
import { Suspense, type ReactNode } from "react";
import { AdminNav } from "@/components/admin/nav";
import { Brand } from "@/components/site/brand";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { logout } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/auth/session";

async function Panel({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="flex-1 lg:grid lg:grid-cols-[16rem_1fr]">
      <div className="on-ink lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto">
        <div className="flex items-center justify-between p-4 lg:p-6">
          <Brand />
          <form action={logout} className="lg:hidden"><Button variant="secondary">Sign out</Button></form>
        </div>
        <AdminNav />
        <div className="mt-auto hidden space-y-3 p-6 text-sm lg:block">
          <a href="/" target="_blank" className="flex items-center gap-2 text-silver hover:text-white">View site <ExternalLink className="size-3.5" aria-hidden="true" /></a>
          <p className="truncate text-muted-foreground" title={admin.email}>{admin.email}</p>
          <form action={logout}><Button variant="secondary" className="w-full">Sign out</Button></form>
        </div>
      </div>
      <main className="min-w-0 p-5 sm:p-8 lg:p-12">{children}</main>
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<div role="status" aria-label="Loading" className="space-y-4 p-12"><Skeleton className="h-10 w-64" /><Skeleton className="h-80 w-full" /></div>}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}
