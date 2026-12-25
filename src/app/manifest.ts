import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/content-loader";
import { SITE_CONFIG } from "@/lib/site-config";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const content = await getSiteContent();
  const faviconUrl =
    content.seo.faviconUrl.trim() ||
    content.brand.logoUrl.trim() ||
    SITE_CONFIG.images.logo;
  const iconType = faviconUrl.toLowerCase().endsWith(".ico")
    ? "image/x-icon"
    : faviconUrl.toLowerCase().endsWith(".webp")
      ? "image/webp"
      : "image/png";

  return {
    name: content.brand.brandName,
    short_name: content.brand.brandName,
    description: content.seo.metaDescription || SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#001C48",
    icons: [
      {
        src: faviconUrl,
        sizes: "any",
        type: iconType,
      },
    ],
  };
}
