import { z } from "zod";
import { parseCoordinates } from "../branches.ts";
import type { Pair } from "../types.ts";
import type { Field } from "./resources.ts";

export const slugify = (text: string) =>
  text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

const splitLines = (text: string) => text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

const optional = (schema: z.ZodType<string, string>) => z.union([z.literal(""), schema]);

const imagePath = z.string().regex(/^\/(images|media)\/[\w.-]+$/, "Upload a photo.");

function fieldSchema(field: Field): z.ZodType {
  const text = z.string().trim();
  switch (field.type) {
    case "text":
      return text.min(field.required ? 1 : 0, "This field is required.").max(300, "Keep this under 300 characters.");
    case "textarea":
      return text.min(field.required ? 1 : 0, "This field is required.").max(8000, "Keep this under 8,000 characters.");
    case "slug":
      return text.transform(slugify);
    case "select":
      return z.enum(Object.keys(field.options ?? {}));
    case "category":
      return text.transform((v) => v || null);
    case "number":
      return z.coerce.number("Enter a whole number.").int("Enter a whole number.").min(0).max(100_000);
    case "price":
      return text.transform((v, ctx) => {
        if (v === "") return null;
        const amount = Number(v.replace(/,/g, ""));
        if (Number.isFinite(amount) && amount >= 0) return amount;
        ctx.addIssue({ code: "custom", message: "Enter a number, or leave it blank." });
        return z.NEVER;
      });
    case "checkbox":
      return z.string().transform((v) => v === "on");
    case "image":
      return field.required ? imagePath : optional(imagePath);
    case "images":
      return text.transform(splitLines).pipe(z.array(imagePath).max(12, "Use up to 12 photos."));
    case "lines":
      return text.max(4000).transform(splitLines);
    case "pairs":
      return text.max(8000).transform((v, ctx): Pair[] =>
        splitLines(v).map((line) => {
          const colon = line.indexOf(":");
          if (colon < 1) ctx.addIssue({ code: "custom", message: `Add a colon to “${line.slice(0, 40)}”, as in “Label: value”.` });
          return { label: line.slice(0, colon).trim(), value: line.slice(colon + 1).trim() };
        }),
      );
    case "url":
      return text.pipe(optional(z.url({ protocol: /^https$/, error: "Paste the full link, starting with https://" })));
    case "email":
      return text.pipe(optional(z.email("Enter a valid email address.")));
    case "phone":
      return text.pipe(optional(z.string().regex(/^\+[\d\s()-]{8,20}$/, "Start with + and the country code.")));
    case "coordinates":
      return text.refine((v) => v === "" || parseCoordinates(v) !== null, "Paste two numbers with a comma between them, as Google Maps copies them.");
    case "currency":
      return text.toUpperCase().pipe(optional(z.string().regex(/^[A-Z]{3}$/, "Use a three-letter code, such as USD.")));
  }
}

export type FieldErrors = Record<string, string>;

export function parseFields(fields: Field[], formData: FormData) {
  const input = Object.fromEntries(fields.map((f) => [f.name, String(formData.get(f.name) ?? "")]));
  const parsed = z.object(Object.fromEntries(fields.map((f) => [f.name, fieldSchema(f)]))).safeParse(input);
  if (parsed.success) return { data: parsed.data as Record<string, unknown> };
  const errors: FieldErrors = {};
  for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
  return { errors };
}

/** Turns a stored value into the text shown in its form control. */
export function toFormValue(field: Field, value: unknown): string {
  if (value === null || value === undefined) return "";
  switch (field.type) {
    case "checkbox":
      return value ? "on" : "";
    case "images":
    case "lines":
      return (typeof value === "string" ? (JSON.parse(value) as string[]) : (value as string[])).join("\n");
    case "pairs":
      return (typeof value === "string" ? (JSON.parse(value) as Pair[]) : (value as Pair[]))
        .map((pair) => `${pair.label}: ${pair.value}`)
        .join("\n");
    default:
      return String(value);
  }
}
