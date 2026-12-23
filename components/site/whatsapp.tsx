import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/content";
import type { BusinessSettings } from "@/lib/types";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.42-.07-.12-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.89 9.88m8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.44h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41" />
    </svg>
  );
}

/**
 * Opens WhatsApp with a pre-filled message. Until a number is configured it
 * leads to the contact form with the same topic, so the button always works.
 */
export async function WhatsAppButton({
  message,
  topic,
  label = "Ask on WhatsApp",
  fallbackLabel = "Send an inquiry",
  className,
}: {
  message: (business: BusinessSettings) => string;
  topic?: string;
  label?: string;
  fallbackLabel?: string;
  className?: string;
}) {
  const { business } = await getSettings();
  const url = whatsappUrl(business.whatsapp, message(business));

  return (
    <Button asChild variant="accent" size="xl" className={className}>
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> {label}
        </a>
      ) : (
        <Link href={topic ? `/contact?topic=${encodeURIComponent(topic)}` : "/contact"}>{fallbackLabel}</Link>
      )}
    </Button>
  );
}
