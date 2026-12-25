import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { configured: false, leads: [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("leads")
      .select("id, full_name, phone, interest, note, source, created_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Failed to load leads:", error);
      return NextResponse.json(
        {
          configured: true,
          error: "Không thể tải danh sách khách liên hệ từ Supabase.",
          leads: [],
        },
        { status: 500, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { configured: true, leads: data ?? [] },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Unexpected error loading leads:", error);
    return NextResponse.json(
      {
        configured: true,
        error: "Đã xảy ra lỗi khi kết nối Supabase.",
        leads: [],
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
