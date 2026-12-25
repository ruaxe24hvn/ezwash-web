"use client";

import { useRef, useState } from "react";
import CmsImage from "@/components/CmsImage";
import { PRESET_MEDIA_ASSETS } from "@/lib/default-content";

interface ImagePickerControlProps {
  label: string;
  imageUrl: string;
  altText?: string;
  onImageUrlChange: (url: string) => void;
  onAltTextChange?: (alt: string) => void;
  allowEmpty?: boolean;
  acceptIco?: boolean;
  previewMode?: "cover" | "icon";
  emptyResetLabel?: string;
}

function isIcoFile(file: File): boolean {
  const mime = file.type.toLowerCase();
  return (
    mime === "image/x-icon" ||
    mime === "image/vnd.microsoft.icon" ||
    file.name.toLowerCase().endsWith(".ico")
  );
}

async function compressImageIfNeeded(file: File): Promise<File> {
  if (file.type === "image/gif" || isIcoFile(file) || file.size <= 350 * 1024) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDimension = 1600;
      let { width, height } = img;

      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "");
          resolve(
            new File([blob], `${baseName}.webp`, { type: "image/webp" })
          );
        },
        "image/webp",
        0.84
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export default function ImagePickerControl({
  label,
  imageUrl,
  altText,
  onImageUrlChange,
  onAltTextChange,
  allowEmpty = false,
  acceptIco = false,
  previewMode = "cover",
  emptyResetLabel = "Dùng logo vector mặc định",
}: ImagePickerControlProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  async function uploadFile(file: File) {
    setError(null);
    const validType =
      file.type.startsWith("image/") || (acceptIco && isIcoFile(file));
    if (!validType) {
      setError(
        acceptIco
          ? "Vui lòng chọn tệp hình ảnh (PNG, JPG, WebP, GIF, AVIF hoặc ICO)."
          : "Vui lòng chọn tệp hình ảnh (PNG, JPG, WebP, GIF, AVIF)."
      );
      return;
    }

    setUploading(true);
    try {
      const prepared = await compressImageIfNeeded(file);
      const formData = new FormData();
      formData.append("file", prepared);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json().catch(() => null)) as {
        url?: string;
        error?: string;
      } | null;

      if (!res.ok || !data?.url) {
        setError(data?.error ?? "Tải ảnh lên thất bại. Vui lòng thử lại.");
        return;
      }

      onImageUrlChange(data.url);
    } catch {
      setError("Không thể kết nối máy chủ khi tải ảnh lên.");
    } finally {
      setUploading(false);
    }
  }

  const acceptValue = acceptIco
    ? "image/png,image/jpeg,image/webp,image/gif,image/avif,image/x-icon,image/vnd.microsoft.icon,.ico"
    : "image/png,image/jpeg,image/webp,image/gif,image/avif";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#001c48]">{label}</span>
        {allowEmpty && imageUrl ? (
          <button
            type="button"
            onClick={() => onImageUrlChange("")}
            className="text-[11px] font-medium text-red-600 hover:underline"
          >
            {emptyResetLabel}
          </button>
        ) : null}
      </div>

      {/* Preview + Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) void uploadFile(dropped);
        }}
        className={`relative overflow-hidden rounded-xl border-2 border-dashed p-2 transition-colors ${
          isDragging
            ? "border-[#0094e8] bg-[#dcf4fc]/40"
            : "border-[#dce7f2] bg-[#f4faff]"
        }`}
      >
        {previewMode === "icon" ? (
          <div className="relative flex items-center justify-center gap-5 rounded-lg border border-[#dce7f2] bg-white py-5">
            {imageUrl ? (
              <>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-[#dce7f2] bg-slate-50 p-1">
                    <CmsImage
                      src={imageUrl}
                      alt={altText ?? label}
                      width={48}
                      height={48}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-medium text-[#3b5272]">
                    48×48
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="relative h-8 w-8 overflow-hidden rounded-lg border border-[#dce7f2] bg-slate-50 p-0.5">
                    <CmsImage
                      src={imageUrl}
                      alt={altText ?? label}
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-medium text-[#3b5272]">
                    32×32
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="relative h-5 w-5 overflow-hidden rounded-sm border border-[#dce7f2] bg-slate-50 p-0.5">
                    <CmsImage
                      src={imageUrl}
                      alt={altText ?? label}
                      width={16}
                      height={16}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-medium text-[#3b5272]">
                    16×16
                  </span>
                </div>
              </>
            ) : (
              <div className="py-2 text-xs text-slate-500">
                Đang dùng logo thương hiệu làm favicon
              </div>
            )}
            {uploading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#001c48]/65 text-xs font-medium text-white backdrop-blur-xs">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                <span>Đang tải favicon...</span>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-100">
            {imageUrl ? (
              <CmsImage
                src={imageUrl}
                alt={altText ?? label}
                fill
                sizes="300px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">
                Chưa có hình ảnh
              </div>
            )}
            {uploading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#001c48]/65 text-xs font-medium text-white backdrop-blur-xs">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                <span>Đang tải ảnh lên...</span>
              </div>
            ) : null}
          </div>
        )}

        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#001c48] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#0094e8] disabled:opacity-60"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" x2="12" y1="3" y2="15" />
            </svg>
            <span>Tải ảnh từ máy</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptValue}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void uploadFile(file);
              e.target.value = "";
            }}
          />
        </div>
        <p className="mt-1.5 text-center text-[10px] text-[#3b5272]">
          {acceptIco
            ? "Kéo thả ảnh PNG/ICO/WebP/JPG vuông (tối đa 3MB)"
            : "Hoặc kéo thả ảnh vào khung (tự tối ưu WebP, tối đa 3MB)"}
        </p>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-2 text-xs text-red-700">
          {error}
        </p>
      ) : null}

      {/* Direct URL input */}
      <div>
        <label className="mb-1 block text-[11px] font-semibold text-[#3b5272]">
          Đường dẫn ảnh (URL)
        </label>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => onImageUrlChange(e.target.value)}
          placeholder="https://... hoặc /api/media/..."
          className="h-9 w-full rounded-lg border border-[#dce7f2] bg-white px-2.5 text-xs text-[#001c48] placeholder:text-slate-400 focus:border-[#0094e8] focus:outline-none"
        />
      </div>

      {/* Alt text */}
      {onAltTextChange ? (
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-[#3b5272]">
            Mô tả ảnh (Alt SEO)
          </label>
          <input
            type="text"
            value={altText ?? ""}
            onChange={(e) => onAltTextChange(e.target.value)}
            placeholder="Mô tả ngắn nội dung ảnh"
            className="h-9 w-full rounded-lg border border-[#dce7f2] bg-white px-2.5 text-xs text-[#001c48] placeholder:text-slate-400 focus:border-[#0094e8] focus:outline-none"
          />
        </div>
      ) : null}

      {/* Preset EZ Wash gallery */}
      <div>
        <span className="mb-1.5 block text-[11px] font-semibold text-[#3b5272]">
          Ảnh có sẵn của EZ Wash
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {PRESET_MEDIA_ASSETS.map((preset) => {
            const active = imageUrl === preset.url;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onImageUrlChange(preset.url);
                  if (onAltTextChange && !altText) {
                    onAltTextChange(preset.alt);
                  }
                }}
                title={preset.label}
                className={`group overflow-hidden rounded-lg border text-left transition-all ${
                  active
                    ? "border-[#0094e8] ring-2 ring-[#0094e8]/30"
                    : "border-[#dce7f2] hover:border-[#0094e8]/60"
                }`}
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <CmsImage
                    src={preset.url}
                    alt={preset.label}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <span className="block truncate bg-white px-1 py-0.5 text-[9px] font-medium text-[#3b5272]">
                  {preset.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
