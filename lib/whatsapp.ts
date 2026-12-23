import type { BusinessSettings } from "./types.ts";

/** wa.me needs the full international number as digits only. */
export function whatsappUrl(number: string, message: string) {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const productMessage = (business: BusinessSettings, product: string) =>
  `Hello ${business.name}, I am interested in ${product}. Please provide more information and pricing.`;

export const serviceMessage = (business: BusinessSettings, service: string) =>
  `Hello ${business.name}, I would like to ask about your ${service} service. My car is: `;

export const generalMessage = (business: BusinessSettings) =>
  `Hello ${business.name}, I have a question about my car.`;
