import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.blogUrl),
  title: {
    default: `${site.blogName} | GTA Home Inspection Guides`,
    template: `%s | ${site.blogName}`,
  },
  description:
    "Practical GTA home and commercial inspection articles from ASM Home & Commercial Inspection. Read buyer, seller, maintenance, and commercial property guides.",
  authors: [{ name: site.name, url: site.url }],
  icons: {
    icon: site.favicon,
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.blogName,
    description: "Inspection guides for GTA buyers, sellers, property managers, and investors.",
    url: site.blogUrl,
    images: [{ url: site.heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.blogName,
    description: "Inspection guides for GTA buyers, sellers, property managers, and investors.",
    images: [site.heroImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
