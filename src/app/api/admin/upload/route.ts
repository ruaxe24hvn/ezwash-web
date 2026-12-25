import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase-admin";

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/x-icon": "ico",
  "image/vnd.microsoft.icon": "ico",
};

const MAX_UPLOAD_BYTES = 3 * 1024 * 1024; // 3 MB
const DATA_URL_FALLBACK_MAX_BYTES = 450 * 1024; // 450 KB
const UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const SUPABASE_BUCKET = "site-media";

export async function POST(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại." },
      { status: 401 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Không thể đọc tệp tải lên." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Vui lòng chọn một tệp hình ảnh." },
      { status: 400 }
    );
  }

  const mimeType = file.type.toLowerCase();
  const ext =
    ALLOWED_TYPES[mimeType] ??
    (file.name.toLowerCase().endsWith(".ico") ? "ico" : undefined);
  if (!ext) {
    return NextResponse.json(
      { error: "Chỉ hỗ trợ ảnh định dạng PNG, JPG, WebP, GIF, AVIF hoặc ICO." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "Dung lượng ảnh tối đa là 3MB." },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const fileName = `ezwash-${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;

  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseAdmin();
      const { error } = await supabase.storage
        .from(SUPABASE_BUCKET)
        .upload(fileName, buffer, {
          contentType: mimeType,
          cacheControl: "31536000",
          upsert: false,
        });

      if (!error) {
        const { data } = supabase.storage
          .from(SUPABASE_BUCKET)
          .getPublicUrl(fileName);
        if (data?.publicUrl) {
          return NextResponse.json({
            url: data.publicUrl,
            storage: "supabase",
          });
        }
      } else {
        console.warn("Supabase storage upload failed, falling back:", error.message);
      }
    } catch (err) {
      console.warn("Supabase storage unexpected error, falling back:", err);
    }
  }

  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, fileName), buffer);
    return NextResponse.json({
      url: `/api/media/${fileName}`,
      storage: "local",
    });
  } catch (err) {
    console.warn("Local disk upload failed:", err);
    if (buffer.length <= DATA_URL_FALLBACK_MAX_BYTES) {
      const normalizedMime = mimeType === "image/jpg" ? "image/jpeg" : mimeType;
      return NextResponse.json({
        url: `data:${normalizedMime};base64,${buffer.toString("base64")}`,
        storage: "inline",
      });
    }
    return NextResponse.json(
      {
        error:
          "Không thể lưu ảnh vào ổ đĩa máy chủ. Vui lòng dán URL ảnh (HTTPS) hoặc chọn ảnh nhỏ hơn 450KB.",
      },
      { status: 500 }
    );
  }
}
