import { cacheLife, cacheTag } from "next/cache";
import type { SiteContent } from "@/lib/content-schema";
import { readSiteContentRaw } from "@/lib/content-store";

export const SITE_CONTENT_CACHE_TAG = "site-content";

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(SITE_CONTENT_CACHE_TAG);
  cacheLife("hours");

  const stored = await readSiteContentRaw();
  return stored.content;
}
