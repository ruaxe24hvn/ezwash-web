import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { SITE_CONTENT_CACHE_TAG } from "@/lib/content-loader";
import { validateSiteContent } from "@/lib/content-schema";
import { readSiteContentRaw, writeSiteContent } from "@/lib/content-store";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET() {
  try {
    const stored = await readSiteContentRaw();
    return NextResponse.json(stored, {
      status: 200,
      headers: NO_STORE_HEADERS,
    });
  } catch (error) {
    console.error("Failed to read site content:", error);
    return NextResponse.json(
      { error: "Không thể tải nội dung trang web lúc này." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PUT(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên không phải JSON hợp lệ." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const candidate =
    body && typeof body === "object" && "content" in body
      ? (body as { content: unknown }).content
      : body;

  const validation = validateSiteContent(candidate, DEFAULT_SITE_CONTENT);
  if (!validation.valid) {
    return NextResponse.json(
      { error: validation.error },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const saved = await writeSiteContent(validation.data);
    revalidateTag(SITE_CONTENT_CACHE_TAG, { expire: 0 });
    revalidatePath("/", "layout");

    return NextResponse.json(
      {
        message: "Đã lưu và xuất bản nội dung thành công.",
        ...saved,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Failed to save site content:", error);
    return NextResponse.json(
      { error: "Không thể lưu nội dung lúc này. Vui lòng thử lại sau." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
