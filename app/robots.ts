import type { MetadataRoute } from "next";
import { SHOW_DRAFTS } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (SHOW_DRAFTS) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/admin" }, sitemap: absoluteUrl("/sitemap.xml") };
}
