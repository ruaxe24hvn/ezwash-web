import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionCookieValue,
  getAdminAuthMode,
  getAdminCookieOptions,
  isAdminAuthenticated,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  const authMode = getAdminAuthMode();

  return NextResponse.json(
    { authenticated, authMode },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Dữ liệu đăng nhập không hợp lệ." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const username =
    body && typeof body === "object" && "username" in body
      ? String((body as { username?: unknown }).username ?? "")
      : "";
  const password =
    body && typeof body === "object" && "password" in body
      ? String((body as { password?: unknown }).password ?? "")
      : "";

  if (!username.trim() || !password) {
    return NextResponse.json(
      { error: "Vui lòng nhập đầy đủ tài khoản và mật khẩu." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json(
      { error: "Tài khoản hoặc mật khẩu không chính xác. Vui lòng thử lại." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const { value, maxAge } = createAdminSessionCookieValue();
  const response = NextResponse.json(
    { authenticated: true, authMode: getAdminAuthMode() },
    { status: 200, headers: NO_STORE_HEADERS }
  );
  response.cookies.set({
    ...getAdminCookieOptions(maxAge),
    value,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json(
    { authenticated: false },
    { status: 200, headers: NO_STORE_HEADERS }
  );
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
