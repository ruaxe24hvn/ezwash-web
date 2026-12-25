import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type LeadRow = {
  id: string;
  full_name: string;
  phone: string;
  interest: string;
  note: string | null;
  source: string;
  created_at: string;
};

export type LeadInsert = {
  id?: string;
  full_name: string;
  phone: string;
  interest: string;
  note?: string | null;
  source?: string;
  created_at?: string;
};

export type LeadUpdate = {
  id?: string;
  full_name?: string;
  phone?: string;
  interest?: string;
  note?: string | null;
  source?: string;
  created_at?: string;
};

export type SiteContentRow = {
  key: string;
  content: Record<string, unknown>;
  version: number;
  updated_at: string;
};

export type SiteContentInsert = {
  key: string;
  content: Record<string, unknown>;
  version?: number;
  updated_at?: string;
};

export type SiteContentUpdate = {
  key?: string;
  content?: Record<string, unknown>;
  version?: number;
  updated_at?: string;
};

export type Database = {
  public: {
    Tables: {
      leads: {
        Row: LeadRow;
        Insert: LeadInsert;
        Update: LeadUpdate;
        Relationships: [];
      };
      site_content: {
        Row: SiteContentRow;
        Insert: SiteContentInsert;
        Update: SiteContentUpdate;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

let supabaseAdminClient: SupabaseClient<Database> | null = null;

/**
 * Returns true if the server-side Supabase environment variables are present.
 */
export function isSupabaseConfigured(): boolean {
  const supabaseUrl =
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return Boolean(supabaseUrl && serviceRoleKey);
}

/**
 * Returns a server-only Supabase admin client using SUPABASE_SERVICE_ROLE_KEY.
 * Must never be imported or called in browser/client components.
 */
export function getSupabaseAdmin(): SupabaseClient<Database> {
  if (typeof window !== "undefined") {
    throw new Error(
      "getSupabaseAdmin() chỉ được phép chạy phía server (Node.js runtime)."
    );
  }

  if (supabaseAdminClient) {
    return supabaseAdminClient;
  }

  const supabaseUrl =
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl) {
    throw new Error(
      "Thiếu biến môi trường SUPABASE_URL hoặc NEXT_PUBLIC_SUPABASE_URL."
    );
  }

  if (!serviceRoleKey) {
    throw new Error("Thiếu biến môi trường SUPABASE_SERVICE_ROLE_KEY.");
  }

  supabaseAdminClient = createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });

  return supabaseAdminClient;
}
