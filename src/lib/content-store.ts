import { promises as fs } from "node:fs";
import path from "node:path";
import {
  mergeWithDefaultContent,
  type SiteContent,
} from "@/lib/content-schema";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

export type StorageMode = "supabase" | "local" | "local-fallback" | "default";

export interface StoredContentPayload {
  content: SiteContent;
  updatedAt: string | null;
  version: number;
  storageMode: StorageMode;
}

const CONTENT_KEY = "homepage";
const DATA_DIR = path.join(process.cwd(), "data");
const LOCAL_CONTENT_FILE = path.join(DATA_DIR, "site-content.json");

interface LocalFileRecord {
  content: unknown;
  version?: number;
  updatedAt?: string;
}

async function readLocalFile(): Promise<StoredContentPayload | null> {
  try {
    const raw = await fs.readFile(LOCAL_CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as LocalFileRecord;
    const contentSource =
      parsed && typeof parsed === "object" && "content" in parsed
        ? parsed.content
        : parsed;
    return {
      content: mergeWithDefaultContent(contentSource, DEFAULT_SITE_CONTENT),
      updatedAt:
        typeof parsed?.updatedAt === "string" ? parsed.updatedAt : null,
      version:
        typeof parsed?.version === "number" && parsed.version >= 0
          ? parsed.version
          : 1,
      storageMode: "local",
    };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return null;
    }
    console.warn("Could not read local site-content.json:", err);
    return null;
  }
}

async function writeLocalFile(
  content: SiteContent,
  version: number,
  updatedAt: string,
  storageMode: StorageMode
): Promise<StoredContentPayload> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const record: LocalFileRecord = {
    content,
    version,
    updatedAt,
  };
  await fs.writeFile(
    LOCAL_CONTENT_FILE,
    JSON.stringify(record, null, 2),
    "utf8"
  );
  return {
    content,
    updatedAt,
    version,
    storageMode,
  };
}

export async function readSiteContentRaw(): Promise<StoredContentPayload> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { data, error } = await supabase
        .from("site_content")
        .select("content, version, updated_at")
        .eq("key", CONTENT_KEY)
        .maybeSingle();

      if (!error && data) {
        return {
          content: mergeWithDefaultContent(data.content, DEFAULT_SITE_CONTENT),
          updatedAt: data.updated_at,
          version: data.version,
          storageMode: "supabase",
        };
      }

      if (!error && !data) {
        const localFallback = await readLocalFile();
        if (localFallback) {
          return { ...localFallback, storageMode: "local-fallback" };
        }
        return {
          content: structuredClone(DEFAULT_SITE_CONTENT),
          updatedAt: null,
          version: 0,
          storageMode: "supabase",
        };
      }

      if (error) {
        console.warn(
          "Supabase site_content read failed, falling back to local file:",
          error.message
        );
        const localFallback = await readLocalFile();
        if (localFallback) {
          return { ...localFallback, storageMode: "local-fallback" };
        }
        return {
          content: structuredClone(DEFAULT_SITE_CONTENT),
          updatedAt: null,
          version: 0,
          storageMode: "local-fallback",
        };
      }
    } catch (err) {
      console.warn(
        "Supabase site_content unexpected error, falling back to local file:",
        err
      );
      const localFallback = await readLocalFile();
      if (localFallback) {
        return { ...localFallback, storageMode: "local-fallback" };
      }
      return {
        content: structuredClone(DEFAULT_SITE_CONTENT),
        updatedAt: null,
        version: 0,
        storageMode: "local-fallback",
      };
    }
  }

  const localRecord = await readLocalFile();
  if (localRecord) {
    return localRecord;
  }

  return {
    content: structuredClone(DEFAULT_SITE_CONTENT),
    updatedAt: null,
    version: 0,
    storageMode: "default",
  };
}

export async function writeSiteContent(
  content: SiteContent
): Promise<StoredContentPayload> {
  const now = new Date().toISOString();
  const current = await readSiteContentRaw();
  const nextVersion = Math.max(1, (current.version || 0) + 1);

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { data, error } = await supabase
        .from("site_content")
        .upsert(
          {
            key: CONTENT_KEY,
            content: content as unknown as Record<string, unknown>,
            version: nextVersion,
            updated_at: now,
          },
          { onConflict: "key" }
        )
        .select("content, version, updated_at")
        .single();

      if (!error && data) {
        return {
          content: mergeWithDefaultContent(data.content, DEFAULT_SITE_CONTENT),
          updatedAt: data.updated_at,
          version: data.version,
          storageMode: "supabase",
        };
      }

      if (error) {
        console.warn(
          "Supabase site_content write failed, falling back to local file:",
          error.message
        );
        return writeLocalFile(content, nextVersion, now, "local-fallback");
      }
    } catch (err) {
      console.warn(
        "Supabase site_content write unexpected error, falling back to local file:",
        err
      );
      return writeLocalFile(content, nextVersion, now, "local-fallback");
    }
  }

  return writeLocalFile(content, nextVersion, now, "local");
}

export async function resetSiteContent(): Promise<StoredContentPayload> {
  return writeSiteContent(structuredClone(DEFAULT_SITE_CONTENT));
}
