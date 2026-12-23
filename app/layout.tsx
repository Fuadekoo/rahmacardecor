import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SHOW_DRAFTS } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Rahma Car Decor", template: "%s | Rahma Car Decor" },
  // A preview with unconfirmed content must never reach search results.
  robots: SHOW_DRAFTS ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#121315" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
