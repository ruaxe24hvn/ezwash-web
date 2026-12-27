"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import CmsImage from "@/components/CmsImage";
import { SITE_CONFIG } from "@/lib/site-config";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || !trimmedPassword) {
      setError("Vui lòng nhập đầy đủ tài khoản và mật khẩu.");
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: trimmedUsername,
          password: trimmedPassword,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        setError(payload?.error ?? "Đăng nhập không thành công.");
        setSubmitting(false);
        return;
      }

      window.location.replace("/admin");
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng thử lại.");
      setSubmitting(false);
    }
  }

  return (
    <div className="water-bg-dark flex min-h-screen w-full items-center justify-center p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="water-orb-dark-primary absolute -top-28 -right-24 h-[440px] w-[440px] rounded-full blur-3xl" />
        <div className="water-orb-dark-sky absolute -bottom-32 -left-24 h-[400px] w-[400px] rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white/95 p-7 shadow-[0_24px_64px_rgba(0,18,48,0.4)] backdrop-blur-xl sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d8e9f6] bg-white p-2 shadow-sm">
            <CmsImage
              src={SITE_CONFIG.images.logo}
              alt="Logo EZ Wash"
              width={56}
              height={56}
              className="h-12 w-12 object-contain"
            />
          </div>

          <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-[#006ba8] uppercase">
            EZ Wash Studio
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#001c48]">
            Trình chỉnh sửa trực quan
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#3b5272]">
            Đăng nhập để chỉnh sửa nội dung từng slide, xem trình chiếu và xuất
            bản trực tiếp lên trang chủ EZ Wash.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-xs font-semibold text-[#001c48]"
            >
              Tài khoản
            </label>
            <input
              id="admin-username"
              name="username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError(null);
              }}
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Nhập tài khoản..."
              className="h-11 w-full rounded-xl border border-[#d8e9f6] bg-[#f4faff] px-3.5 text-sm text-[#001c48] placeholder:text-slate-400 focus:border-[#0094e8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold text-[#001c48]"
            >
              Mật khẩu
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                autoComplete="current-password"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder="Nhập mật khẩu..."
                className="h-11 w-full rounded-xl border border-[#d8e9f6] bg-[#f4faff] px-3.5 pr-16 text-sm text-[#001c48] placeholder:text-slate-400 focus:border-[#0094e8] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md px-2 py-1 text-[11px] font-semibold text-[#3b5272] hover:bg-[#dcf4fc] hover:text-[#001c48]"
              >
                {showPassword ? "Ẩn" : "Hiện"}
              </button>
            </div>
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0094e8] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,148,232,0.28)] transition-all hover:bg-[#006ba8] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {submitting ? "Đang mở Studio..." : "Đăng nhập"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#d8e9f6] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-[#3b5272] transition-colors hover:text-[#006ba8]"
          >
            ← Quay lại trang chủ EZ Wash
          </Link>
        </div>
      </div>
    </div>
  );
}
