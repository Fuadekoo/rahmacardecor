import { Button } from "@/components/ui/button";
import { getBranches, getSettings } from "@/lib/content";
import type { Branch, BusinessSettings } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";
import { BranchPicker, type BranchOption } from "./branch-list";
import { WhatsAppButton, WhatsAppIcon } from "./whatsapp";

/** Adds each branch's own order link. A branch without a WhatsApp number uses the main one. */
export function withOrderLinks(branches: Branch[], business: BusinessSettings, message: string): BranchOption[] {
  return branches.map((branch) => ({
    ...branch,
    orderUrl: whatsappUrl(branch.whatsapp || business.whatsapp, `${message}\nBranch: ${branch.name}`),
  }));
}

/** Lets the customer pick a branch first. With fewer than two branches it goes straight to WhatsApp. */
export async function OrderButton({
  message,
  topic,
  className,
}: {
  message: (business: BusinessSettings) => string;
  topic: string;
  className?: string;
}) {
  const [branches, { business }] = await Promise.all([getBranches(), getSettings()]);
  if (branches.length < 2) return <WhatsAppButton message={message} topic={topic} className={className} />;
  return (
    <BranchPicker
      branches={withOrderLinks(branches, business, message(business))}
      title={topic}
      trigger={
        <Button variant="accent" size="xl" className={className}>
          <WhatsAppIcon /> Order from a branch
        </Button>
      }
    />
  );
}
