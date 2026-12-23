import type { Metadata } from "next";

export const siteUrl = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const absoluteUrl = (path: string) => new URL(path, siteUrl).toString();

/** Title, description, canonical and social tags for one page. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const images = [image || "/opengraph.jpg"];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: "Rahma Car Decor", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const mainNav = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Our Work" },
  { href: "/branches", label: "Branches" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
