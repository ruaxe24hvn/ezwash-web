import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { SITE_CONTENT_CACHE_TAG } from "@/lib/content-loader";
import { resetSiteContent } from "@/lib/content-store";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function POST() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const saved = await resetSiteContent();
    revalidateTag(SITE_CONTENT_CACHE_TAG, { expire: 0 });
    revalidatePath("/", "layout");

    return NextResponse.json(
      {
        message: "Đã khôi phục toàn bộ nội dung mặc định.",
        ...saved,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Failed to reset site content:", error);
    return NextResponse.json(
      { error: "Không thể khôi phục nội dung mặc định lúc này." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
