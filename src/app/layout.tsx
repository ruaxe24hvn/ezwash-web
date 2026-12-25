import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getSiteContent } from "@/lib/content-loader";
import { isSafeUrl } from "@/lib/content-schema";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const { seo, brand, hero } = content;
  const siteUrl = isSafeUrl(brand.siteUrl) ? brand.siteUrl : SITE_CONFIG.siteUrl;
  const faviconUrl =
    seo.faviconUrl.trim() || brand.logoUrl.trim() || SITE_CONFIG.images.logo;
  const titleDefault = seo.pageTitle.trim() || SITE_CONFIG.brandName;
  const titleTemplate = seo.titleTemplate.trim() || `%s | ${brand.brandName}`;
  const description = seo.metaDescription.trim() || SITE_CONFIG.description;
  const ogImage = hero.heroImage.trim() || SITE_CONFIG.images.stationHero;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: titleDefault,
      template: titleTemplate,
    },
    description,
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url: siteUrl,
      siteName: brand.brandName,
      title: titleDefault,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: hero.heroImageAlt || titleDefault,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
      images: [ogImage],
    },
    icons: {
      icon: faviconUrl,
      shortcut: faviconUrl,
      apple: faviconUrl,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
