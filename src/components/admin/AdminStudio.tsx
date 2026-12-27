"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import CmsImage from "@/components/CmsImage";
import {
  mergeWithDefaultContent,
  type SectionId,
  type SiteContent,
} from "@/lib/content-schema";
import type { StorageMode } from "@/lib/content-store";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";
import { SITE_CONFIG } from "@/lib/site-config";
import LeadsDrawer from "./LeadsDrawer";
import PresentationModal from "./PresentationModal";
import PropertyInspector from "./PropertyInspector";
import SlideCanvas from "./SlideCanvas";
import SlideFilmstrip from "./SlideFilmstrip";
import type { SelectionTarget, SlideId } from "./types";

interface AdminStudioProps {
  initialContent: SiteContent;
  initialUpdatedAt: string | null;
  initialVersion: number;
  initialStorageMode: StorageMode;
}

interface ToastState {
  type: "success" | "error" | "info";
  message: string;
}

const MAX_HISTORY = 40;

function formatStorageBadge(mode: StorageMode): string {
  switch (mode) {
    case "supabase":
      return "Supabase";
    case "local-fallback":
      return "File dự phòng";
    case "local":
      return "Lưu cục bộ";
    default:
      return "Mặc định";
  }
}

export default function AdminStudio({
  initialContent,
  initialUpdatedAt,
  initialVersion,
  initialStorageMode,
}: AdminStudioProps) {
  const router = useRouter();
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const [savedContent, setSavedContent] = useState<SiteContent>(initialContent);
  const [draftContent, setDraftContent] = useState<SiteContent>(initialContent);
  const [historyPast, setHistoryPast] = useState<SiteContent[]>([]);
  const [historyFuture, setHistoryFuture] = useState<SiteContent[]>([]);

  const [activeSlideId, setActiveSlideId] = useState<SlideId>("hero");
  const [selectedTarget, setSelectedTarget] = useState<SelectionTarget>({
    kind: "slide",
    slideId: "hero",
  });

  const [updatedAt, setUpdatedAt] = useState<string | null>(initialUpdatedAt);
  const [version, setVersion] = useState<number>(initialVersion);
  const [storageMode, setStorageMode] =
    useState<StorageMode>(initialStorageMode);

  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [previewMode, setPreviewMode] = useState<"slideshow" | "fullpage" | null>(
    null
  );
  const [leadsOpen, setLeadsOpen] = useState(false);
  const [mobileFilmstripOpen, setMobileFilmstripOpen] = useState(false);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const isDirty =
    JSON.stringify(draftContent) !== JSON.stringify(savedContent);

  const showToast = useCallback(
    (type: ToastState["type"], message: string) => {
      setToast({ type, message });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    if (!isDirty) return;
    function handleBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  const updateContent = useCallback(
    (updater: (draft: SiteContent) => SiteContent) => {
      setDraftContent((prev) => {
        const next = updater(structuredClone(prev));
        if (JSON.stringify(next) === JSON.stringify(prev)) {
          return prev;
        }
        setHistoryPast((past) => [...past.slice(-(MAX_HISTORY - 1)), prev]);
        setHistoryFuture([]);
        return next;
      });
    },
    []
  );

  const handleUndo = useCallback(() => {
    setHistoryPast((past) => {
      if (past.length === 0) return past;
      const previous = past[past.length - 1];
      setHistoryFuture((future) => [draftContent, ...future.slice(0, MAX_HISTORY - 1)]);
      setDraftContent(previous);
      return past.slice(0, -1);
    });
  }, [draftContent]);

  const handleRedo = useCallback(() => {
    setHistoryFuture((future) => {
      if (future.length === 0) return future;
      const next = future[0];
      setHistoryPast((past) => [...past.slice(-(MAX_HISTORY - 1)), draftContent]);
      setDraftContent(next);
      return future.slice(1);
    });
  }, [draftContent]);

  const handleSave = useCallback(async () => {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: draftContent }),
      });

      const payload = (await res.json().catch(() => null)) as {
        content?: SiteContent;
        updatedAt?: string | null;
        version?: number;
        storageMode?: StorageMode;
        error?: string;
        message?: string;
      } | null;

      if (res.status === 401) {
        showToast("error", "Phiên đăng nhập đã hết hạn. Đang chuyển về đăng nhập...");
        router.refresh();
        return;
      }

      if (!res.ok || !payload?.content) {
        showToast(
          "error",
          payload?.error ?? "Không thể lưu nội dung. Vui lòng thử lại."
        );
        return;
      }

      setSavedContent(payload.content);
      setDraftContent(payload.content);
      setUpdatedAt(payload.updatedAt ?? new Date().toISOString());
      setVersion(payload.version ?? version + 1);
      if (payload.storageMode) {
        setStorageMode(payload.storageMode);
      }
      showToast(
        "success",
        payload.message ?? "Đã lưu và xuất bản lên trang chủ."
      );
    } catch {
      showToast("error", "Không thể kết nối máy chủ để lưu thay đổi.");
    } finally {
      setSaving(false);
    }
  }, [draftContent, router, saving, showToast, version]);

  // Global keyboard shortcuts (Ctrl/Cmd+S, Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const isMod = e.metaKey || e.ctrlKey;
      if (!isMod) return;

      if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        void handleSave();
        return;
      }

      const tag = (e.target as HTMLElement | null)?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (isTyping) return;

      if (e.key.toLowerCase() === "z" && e.shiftKey) {
        e.preventDefault();
        handleRedo();
      } else if (e.key.toLowerCase() === "z") {
        e.preventDefault();
        handleUndo();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleRedo, handleSave, handleUndo]);

  function handleSelectSlide(slideId: SlideId) {
    setActiveSlideId(slideId);
    setSelectedTarget({ kind: "slide", slideId });
    setMobileFilmstripOpen(false);
  }

  function handleToggleSectionVisibility(sectionId: SectionId) {
    updateContent((d) => {
      const exists = d.layout.hiddenSections.includes(sectionId);
      const nextHidden = exists
        ? d.layout.hiddenSections.filter((id) => id !== sectionId)
        : [...d.layout.hiddenSections, sectionId];
      return {
        ...d,
        layout: { ...d.layout, hiddenSections: nextHidden },
      };
    });
  }

  function handleMoveSection(sectionId: SectionId, direction: "up" | "down") {
    updateContent((d) => {
      const order = [...d.layout.sectionOrder];
      const idx = order.indexOf(sectionId);
      const targetIdx = direction === "up" ? idx - 1 : idx + 1;
      if (idx === -1 || targetIdx < 0 || targetIdx >= order.length) return d;
      const [moved] = order.splice(idx, 1);
      order.splice(targetIdx, 0, moved);
      return { ...d, layout: { ...d.layout, sectionOrder: order } };
    });
  }

  function handleExportJson() {
    setMoreMenuOpen(false);
    const blob = new Blob([JSON.stringify(draftContent, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ezwash-content-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("info", "Đã xuất bản sao nội dung (.json).");
  }

  async function handleImportFile(file: File) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const candidate =
        parsed && typeof parsed === "object" && "content" in parsed
          ? (parsed as { content: unknown }).content
          : parsed;
      const merged = mergeWithDefaultContent(candidate, DEFAULT_SITE_CONTENT);
      updateContent(() => merged);
      showToast("success", "Đã nhập tệp JSON. Bấm \"Lưu & Xuất bản\" để áp dụng.");
    } catch {
      showToast("error", "Tệp JSON không hợp lệ hoặc bị lỗi định dạng.");
    }
  }

  async function handleResetDefault() {
    setMoreMenuOpen(false);
    const confirmed = window.confirm(
      "Khôi phục toàn bộ nội dung trang chủ về mặc định ban đầu? Thao tác này sẽ ghi đè bản hiện tại."
    );
    if (!confirmed || resetting) return;

    setResetting(true);
    try {
      const res = await fetch("/api/content/reset", { method: "POST" });
      const payload = (await res.json().catch(() => null)) as {
        content?: SiteContent;
        updatedAt?: string | null;
        version?: number;
        storageMode?: StorageMode;
        error?: string;
      } | null;

      if (!res.ok || !payload?.content) {
        showToast("error", payload?.error ?? "Không thể khôi phục mặc định.");
        return;
      }

      setSavedContent(payload.content);
      setDraftContent(payload.content);
      setHistoryPast([]);
      setHistoryFuture([]);
      setUpdatedAt(payload.updatedAt ?? new Date().toISOString());
      setVersion(payload.version ?? version + 1);
      if (payload.storageMode) setStorageMode(payload.storageMode);
      setSelectedTarget({ kind: "slide", slideId: activeSlideId });
      showToast("success", "Đã khôi phục nội dung mặc định.");
    } catch {
      showToast("error", "Lỗi kết nối máy chủ khi khôi phục.");
    } finally {
      setResetting(false);
    }
  }

  async function handleLogout() {
    setMoreMenuOpen(false);
    if (
      isDirty &&
      !window.confirm("Bạn còn thay đổi chưa lưu. Vẫn muốn đăng xuất?")
    ) {
      return;
    }
    await fetch("/api/admin/auth", {
      method: "DELETE",
      credentials: "same-origin",
    });
    window.location.replace("/admin");
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#eef3f8] text-[#001c48]">
      {/* Top Studio Toolbar */}
      <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[#dce7f2] bg-white px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {/* Mobile toggles */}
          <button
            type="button"
            onClick={() => setMobileFilmstripOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce7f2] text-[#001c48] lg:hidden"
            aria-label="Mở danh sách slide"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
              <rect width="7" height="18" x="3" y="3" rx="1" />
              <rect width="11" height="18" x="12" y="3" rx="1" />
            </svg>
          </button>

          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-lg pr-1"
            title="Về trang chủ EZ Wash"
          >
            <CmsImage
              src={draftContent.brand.logoUrl || SITE_CONFIG.images.logo}
              alt="Logo EZ Wash"
              width={28}
              height={28}
              className="h-7 w-7 rounded object-contain"
            />
            <span className="hidden text-sm font-extrabold tracking-tight text-[#001c48] sm:inline">
              EZ Wash <span className="font-semibold text-[#006ba8]">Studio</span>
            </span>
          </Link>

          <span className="hidden h-5 w-px bg-[#dce7f2] md:inline-block" />

          <div className="hidden items-center gap-1.5 text-[11px] md:flex">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-semibold ${
                isDirty
                  ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                  : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isDirty ? "bg-amber-500" : "bg-emerald-500"
                }`}
              />
              {isDirty ? "Chưa lưu" : "Đã đồng bộ"}
            </span>

            <span className="hidden rounded-full bg-[#f4faff] px-2 py-0.5 font-medium text-[#3b5272] ring-1 ring-[#dce7f2] xl:inline">
              {formatStorageBadge(storageMode)}
              {version > 0 ? ` · v${version}` : ""}
            </span>
          </div>
        </div>

        {/* Center Undo/Redo & Preview Actions */}
        <div className="flex items-center gap-1.5">
          <div className="hidden items-center rounded-lg border border-[#dce7f2] bg-[#f7fafd] p-0.5 sm:inline-flex">
            <button
              type="button"
              disabled={historyPast.length === 0}
              onClick={handleUndo}
              title="Hoàn tác (Ctrl+Z)"
              aria-label="Hoàn tác"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#001c48] hover:bg-white disabled:opacity-35"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5">
                <path d="M9 14 4 9l5-5" />
                <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
              </svg>
            </button>
            <button
              type="button"
              disabled={historyFuture.length === 0}
              onClick={handleRedo}
              title="Làm lại (Ctrl+Shift+Z)"
              aria-label="Làm lại"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#001c48] hover:bg-white disabled:opacity-35"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5">
                <path d="m15 14 5-5-5-5" />
                <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPreviewMode("slideshow")}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#dce7f2] bg-white px-2.5 text-xs font-semibold text-[#001c48] hover:bg-[#f4faff] sm:px-3"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5 text-[#006ba8]">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span className="hidden sm:inline">Trình chiếu</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode("fullpage")}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#dce7f2] bg-white px-3 text-xs font-semibold text-[#001c48] hover:bg-[#f4faff] md:inline-flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5 text-[#006ba8]">
              <rect width="18" height="14" x="3" y="3" rx="2" />
              <line x1="8" x2="16" y1="21" y2="21" />
              <line x1="12" x2="12" y1="17" y2="21" />
            </svg>
            <span>Xem toàn trang</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveSlideId("contact-brand");
              setSelectedTarget({ kind: "site-seo" });
              setMobileInspectorOpen(true);
            }}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#dce7f2] bg-white px-3 text-xs font-semibold text-[#001c48] hover:bg-[#f4faff] lg:inline-flex"
            title="Cập nhật tiêu đề trang & biểu tượng favicon"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5 text-[#006ba8]">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>Tiêu đề &amp; Favicon</span>
          </button>

          <button
            type="button"
            onClick={() => setLeadsOpen(true)}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#dce7f2] bg-white px-3 text-xs font-semibold text-[#001c48] hover:bg-[#f4faff] lg:inline-flex"
          >
            <span>Khách liên hệ</span>
          </button>

          {/* More menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreMenuOpen((v) => !v)}
              aria-label="Tùy chọn khác"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce7f2] bg-white text-[#001c48] hover:bg-[#f4faff]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button>

            {moreMenuOpen ? (
              <div
                onMouseLeave={() => setMoreMenuOpen(false)}
                className="absolute right-0 mt-1.5 w-52 overflow-hidden rounded-xl border border-[#dce7f2] bg-white py-1 shadow-xl"
              >
                <Link
                  href="/"
                  target="_blank"
                  onClick={() => setMoreMenuOpen(false)}
                  className="block px-3.5 py-2 text-xs font-medium text-[#001c48] hover:bg-[#f4faff]"
                >
                  Mở trang web trực tiếp ↗
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setPreviewMode("fullpage");
                  }}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-[#001c48] hover:bg-[#f4faff] md:hidden"
                >
                  Xem trước toàn trang
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setActiveSlideId("contact-brand");
                    setSelectedTarget({ kind: "site-seo" });
                    setMobileInspectorOpen(true);
                  }}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-[#001c48] hover:bg-[#f4faff] lg:hidden"
                >
                  Tiêu đề &amp; Favicon
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setLeadsOpen(true);
                  }}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-[#001c48] hover:bg-[#f4faff] lg:hidden"
                >
                  Khách liên hệ tư vấn
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-[#001c48] hover:bg-[#f4faff]"
                >
                  Xuất bản sao (.json)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    importInputRef.current?.click();
                  }}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-[#001c48] hover:bg-[#f4faff]"
                >
                  Nhập tệp nội dung (.json)
                </button>
                <div className="my-1 border-t border-[#dce7f2]" />
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => void handleResetDefault()}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-50"
                >
                  {resetting ? "Đang khôi phục..." : "Khôi phục mặc định"}
                </button>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="block w-full px-3.5 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Đăng xuất
                </button>
              </div>
            ) : null}

            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleImportFile(file);
                e.target.value = "";
              }}
            />
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold text-white shadow-sm transition-all sm:px-4 ${
              isDirty
                ? "bg-[#0094e8] hover:bg-[#006ba8]"
                : "bg-[#001c48] hover:bg-[#0094e8]"
            } disabled:opacity-65`}
          >
            {saving ? (
              <>
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                <span>Đang lưu...</span>
              </>
            ) : (
              <span>Lưu &amp; Xuất bản</span>
            )}
          </button>

          {/* Mobile inspector toggle */}
          <button
            type="button"
            onClick={() => setMobileInspectorOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce7f2] text-[#001c48] xl:hidden"
            aria-label="Mở bảng thuộc tính"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main 3-pane Workspace */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Left Filmstrip (Desktop) */}
        <div className="hidden h-full w-64 shrink-0 lg:block">
          <SlideFilmstrip
            content={draftContent}
            activeSlideId={activeSlideId}
            onSelectSlide={handleSelectSlide}
            onToggleSectionVisibility={handleToggleSectionVisibility}
            onMoveSection={handleMoveSection}
          />
        </div>

        {/* Left Filmstrip (Mobile drawer) */}
        {mobileFilmstripOpen ? (
          <div
            className="fixed inset-0 z-40 flex bg-[#001230]/40 lg:hidden"
            onClick={() => setMobileFilmstripOpen(false)}
          >
            <div
              className="h-full w-72 max-w-[85vw] bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <SlideFilmstrip
                content={draftContent}
                activeSlideId={activeSlideId}
                onSelectSlide={handleSelectSlide}
                onToggleSectionVisibility={handleToggleSectionVisibility}
                onMoveSection={handleMoveSection}
              />
            </div>
          </div>
        ) : null}

        {/* Center Slide Stage */}
        <SlideCanvas
          content={draftContent}
          activeSlideId={activeSlideId}
          selectedTarget={selectedTarget}
          onSelectTarget={setSelectedTarget}
          onUpdateContent={updateContent}
          onNavigateSlide={handleSelectSlide}
        />

        {/* Right Property Inspector (Desktop XL+) */}
        <div className="hidden h-full w-[332px] shrink-0 xl:block">
          <PropertyInspector
            content={draftContent}
            activeSlideId={activeSlideId}
            selectedTarget={selectedTarget}
            onSelectTarget={setSelectedTarget}
            onUpdateContent={updateContent}
            onToggleSectionVisibility={handleToggleSectionVisibility}
          />
        </div>

        {/* Right Property Inspector (Drawer on < XL) */}
        {mobileInspectorOpen ? (
          <div
            className="fixed inset-0 z-40 flex justify-end bg-[#001230]/40 xl:hidden"
            onClick={() => setMobileInspectorOpen(false)}
          >
            <div
              className="h-full w-80 max-w-[90vw] bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <PropertyInspector
                content={draftContent}
                activeSlideId={activeSlideId}
                selectedTarget={selectedTarget}
                onSelectTarget={setSelectedTarget}
                onUpdateContent={updateContent}
                onToggleSectionVisibility={handleToggleSectionVisibility}
              />
            </div>
          </div>
        ) : null}
      </div>

      {/* Subtle footer timestamp on desktop */}
      {updatedAt ? (
        <div className="hidden h-6 shrink-0 items-center justify-between border-t border-[#dce7f2] bg-white px-4 text-[10px] text-[#3b5272] sm:flex">
          <span>
            Bản lưu gần nhất: {new Date(updatedAt).toLocaleString("vi-VN")}
          </span>
          <span>
            Lưu trữ: {formatStorageBadge(storageMode)} · Phiên bản {version}
          </span>
        </div>
      ) : null}

      {/* Toast notification */}
      {toast ? (
        <div
          role="status"
          className={`fixed right-5 bottom-8 z-50 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-xl ${
            toast.type === "error"
              ? "bg-red-600"
              : toast.type === "info"
                ? "bg-[#001c48]"
                : "bg-emerald-600"
          }`}
        >
          {toast.message}
        </div>
      ) : null}

      <PresentationModal
        mode={previewMode}
        content={draftContent}
        initialSlideId={activeSlideId}
        onClose={() => setPreviewMode(null)}
        onEditSlide={handleSelectSlide}
      />

      <LeadsDrawer open={leadsOpen} onClose={() => setLeadsOpen(false)} />
    </div>
  );
}
