import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE_CONFIG } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
