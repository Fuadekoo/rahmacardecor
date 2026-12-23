import type { Availability } from "./types.ts";

export function formatPrice(price: number | null, currency: string) {
  if (price === null) return "Ask for price";
  const amount = price.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return currency ? `${currency} ${amount}` : amount;
}

export const availabilityLabels: Record<Availability, string> = {
  ask: "Ask about availability",
  in_stock: "In stock",
  made_to_order: "Made to order",
  out_of_stock: "Out of stock",
};

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
