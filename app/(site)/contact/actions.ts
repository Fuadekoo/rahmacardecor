"use server";

import { randomUUID } from "node:crypto";
import { z } from "zod";
import { getSettings } from "@/lib/content";
import { db } from "@/lib/db/client";
import { clientIp, withinLimit } from "@/lib/rate-limit";
import { whatsappUrl } from "@/lib/whatsapp";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .max(30, "This number is too long.")
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Enter a phone number we can reach you on."),
  email: z.union([z.literal(""), z.email("Enter a valid email address, or leave it blank.").max(200)]),
  vehicle: z.string().trim().max(120),
  topic: z.string().trim().max(120),
  message: z.string().trim().min(10, "Tell us a little more about what you need.").max(3000, "Keep your message under 3,000 characters."),
});

type Values = Record<keyof z.infer<typeof inquirySchema>, string>;

export type InquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; errors: Partial<Values>; values: Values }
  | { status: "sent"; name: string; whatsapp: string | null };

export async function sendInquiry(_: InquiryState, formData: FormData): Promise<InquiryState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const values: Values = {
    name: text("name"), phone: text("phone"), email: text("email").trim(),
    vehicle: text("vehicle"), topic: text("topic"), message: text("message"),
  };

  // Hidden field: people never see it, so anything in it came from a bot.
  if (text("website")) return { status: "sent", name: values.name, whatsapp: null };

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return {
      status: "error",
      message: "Check the highlighted fields and send again.",
      errors: Object.fromEntries(Object.entries(fieldErrors).map(([key, list]) => [key, list?.[0]])),
      values,
    };
  }

  const inquiry = parsed.data;
  try {
    if (!(await withinLimit(`inquiry:${await clientIp()}`, 5, 10))) {
      return { status: "error", message: "You've sent several messages already. Wait a few minutes and try again.", errors: {}, values };
    }
    await db.execute({
      sql: `INSERT INTO inquiries (id, name, phone, email, vehicle, topic, message, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [randomUUID(), inquiry.name, inquiry.phone, inquiry.email, inquiry.vehicle, inquiry.topic, inquiry.message, new Date().toISOString()],
    });
  } catch (error) {
    console.error("Saving an inquiry failed", error);
    return { status: "error", message: "Your message wasn't sent because of a problem on our side. Please call us or use WhatsApp instead.", errors: {}, values };
  }

  const { business } = await getSettings();
  const lines = [
    `Hello ${business.name}, this is ${inquiry.name}.`,
    inquiry.topic && `About: ${inquiry.topic}`,
    inquiry.vehicle && `Car: ${inquiry.vehicle}`,
    inquiry.message,
  ];
  return { status: "sent", name: inquiry.name, whatsapp: whatsappUrl(business.whatsapp, lines.filter(Boolean).join("\n")) };
}
