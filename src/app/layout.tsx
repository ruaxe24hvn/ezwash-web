import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default:
      "EZ Wash — Hệ Sinh Thái Rửa Xe 24h, Giặt Sấy Tự Động & Sản Phẩm Tẩy Rửa",
    template: "%s | EZ Wash",
  },
  description:
    "Công ty TNHH EZ Wash (MST 0319797485) phát triển hệ sinh thái vận hành tự động 24/7: hệ thống quản lý và điểm Rửa xe 24h, hệ thống Giặt sấy tự động, nước rửa và nước giặt tối ưu hiệu quả kinh tế.",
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
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: "EZ Wash — Clean Fast. Shine Last. | Rửa Xe 24h, Giặt Sấy & Tẩy Rửa",
    description:
      "Hệ sinh thái làm sạch tự động 24/7 tối ưu vận hành, kinh doanh và hiệu quả kinh tế của Công ty TNHH EZ Wash.",
    images: [
      {
        url: SITE_CONFIG.images.stationHero,
        width: 1200,
        height: 630,
        alt: "Hệ sinh thái EZ Wash và điểm Rửa xe 24h tự phục vụ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EZ Wash — Clean Fast. Shine Last.",
    description:
      "Hệ sinh thái Rửa xe 24h, Giặt sấy tự động và sản phẩm Tẩy rửa, Nước rửa, Nước giặt.",
    images: [SITE_CONFIG.images.stationHero],
  },
  icons: {
    icon: SITE_CONFIG.images.logo,
    apple: SITE_CONFIG.images.logo,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.legalName,
      alternateName: SITE_CONFIG.brandName,
      slogan: SITE_CONFIG.slogan,
      taxID: SITE_CONFIG.taxId,
      url: SITE_CONFIG.siteUrl,
      logo: SITE_CONFIG.images.logo,
      email: SITE_CONFIG.contact.email,
      telephone: SITE_CONFIG.contact.telephoneE164,
      hasMap: SITE_CONFIG.contact.googleMapsUrl,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.contact.telephoneE164,
        contactType: "customer service",
        areaServed: "VN",
        availableLanguage: "Vietnamese",
      },
      sameAs: [...SITE_CONFIG.sameAs],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.brandName,
      inLanguage: "vi-VN",
      publisher: {
        "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_CONFIG.siteUrl}/#localbusiness`,
      name: SITE_CONFIG.legalName,
      url: SITE_CONFIG.siteUrl,
      telephone: SITE_CONFIG.contact.telephoneE164,
      email: SITE_CONFIG.contact.email,
      taxID: SITE_CONFIG.taxId,
      hasMap: SITE_CONFIG.contact.googleMapsUrl,
      parentOrganization: {
        "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      },
    },
  ],
};

const structuredDataJson = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c"
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: structuredDataJson,
          }}
        />
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
