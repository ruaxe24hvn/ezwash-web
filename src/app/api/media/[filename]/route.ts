import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const SAFE_FILENAME_REGEX = /^[a-zA-Z0-9._-]+$/;

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;

  if (
    !filename ||
    filename.includes("..") ||
    !SAFE_FILENAME_REGEX.test(filename)
  ) {
    return NextResponse.json({ error: "Tên tệp không hợp lệ." }, { status: 400 });
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return NextResponse.json(
      { error: "Định dạng tệp không được hỗ trợ." },
      { status: 400 }
    );
  }

  const targetPath = path.join(UPLOADS_DIR, path.basename(filename));
  try {
    const fileBuffer = await fs.readFile(targetPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return NextResponse.json(
        { error: "Không tìm thấy hình ảnh." },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Không thể đọc hình ảnh." },
      { status: 500 }
    );
  }
}
