import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getSiteContent } from "@/lib/content-loader";
import { deriveContactLinks } from "@/lib/content-schema";
import { SITE_CONFIG } from "@/lib/site-config";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();
  const { brand } = content;
  const contactLinks = deriveContactLinks(brand.contact);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${brand.siteUrl}/#organization`,
        name: brand.legalName,
        alternateName: brand.brandName,
        slogan: brand.slogan,
        taxID: brand.taxId,
        url: brand.siteUrl,
        logo: brand.logoUrl || SITE_CONFIG.images.logo,
        email: brand.contact.email,
        telephone: contactLinks.telephoneE164,
        hasMap: brand.contact.googleMapsUrl,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: contactLinks.telephoneE164,
          contactType: "customer service",
          areaServed: "VN",
          availableLanguage: "Vietnamese",
        },
        sameAs: [...SITE_CONFIG.sameAs],
      },
      {
        "@type": "WebSite",
        "@id": `${brand.siteUrl}/#website`,
        url: brand.siteUrl,
        name: brand.brandName,
        inLanguage: "vi-VN",
        publisher: {
          "@id": `${brand.siteUrl}/#organization`,
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${brand.siteUrl}/#localbusiness`,
        name: brand.legalName,
        url: brand.siteUrl,
        telephone: contactLinks.telephoneE164,
        email: brand.contact.email,
        taxID: brand.taxId,
        hasMap: brand.contact.googleMapsUrl,
        parentOrganization: {
          "@id": `${brand.siteUrl}/#organization`,
        },
      },
    ],
  };

  const structuredDataJson = JSON.stringify(structuredData).replace(
    /</g,
    "\\u003c"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: structuredDataJson,
        }}
      />
      <Header brand={brand} />
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer brand={brand} />
    </>
  );
}
