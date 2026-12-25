"use client";

import type { ReactNode } from "react";

interface EditableBlockProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  disableDelete?: boolean;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}

export default function EditableBlock({
  label,
  isSelected,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  disableDelete = false,
  dark = false,
  className = "",
  children,
}: EditableBlockProps) {
  const hasActions = Boolean(onMoveUp || onMoveDown || onDuplicate || onDelete);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className={`group/block relative rounded-2xl transition-all ${
        isSelected
          ? "ring-2 ring-[#0094e8] ring-offset-2 " +
            (dark ? "ring-offset-[#00285a]" : "ring-offset-white")
          : dark
            ? "hover:ring-1 hover:ring-[#7cc8f0]/60"
            : "hover:ring-1 hover:ring-[#0094e8]/50"
      } ${className}`}
    >
      {/* Top-left selection badge */}
      <div
        className={`pointer-events-none absolute -top-3 left-2.5 z-30 flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-normal shadow-sm transition-opacity whitespace-nowrap ${
          isSelected
            ? "bg-[#0094e8] text-white opacity-100"
            : "bg-[#001c48]/90 text-white opacity-0 group-hover/block:opacity-100"
        }`}
      >
        <span>{label}</span>
      </div>

      {/* Floating quick actions when selected */}
      {isSelected && hasActions ? (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute -top-3 right-2.5 z-30 inline-flex items-center gap-0.5 rounded-full border border-[#d8e9f6] bg-white px-1 py-0.5 text-[#001c48] shadow-md"
        >
          {onMoveUp ? (
            <button
              type="button"
              onClick={onMoveUp}
              title="Di chuyển lên"
              aria-label="Di chuyển lên"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#dcf4fc] hover:text-[#006ba8]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3 w-3">
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
          ) : null}
          {onMoveDown ? (
            <button
              type="button"
              onClick={onMoveDown}
              title="Di chuyển xuống"
              aria-label="Di chuyển xuống"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#dcf4fc] hover:text-[#006ba8]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3 w-3">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          ) : null}
          {onDuplicate ? (
            <button
              type="button"
              onClick={onDuplicate}
              title="Nhân bản"
              aria-label="Nhân bản"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#dcf4fc] hover:text-[#006ba8]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3 w-3">
                <rect width="13" height="13" x="9" y="9" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
          ) : null}
          {onDelete ? (
            <button
              type="button"
              onClick={onDelete}
              disabled={disableDelete}
              title={disableDelete ? "Cần ít nhất 1 mục" : "Xóa mục này"}
              aria-label="Xóa mục này"
              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3 w-3">
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="m19 6-1 14H6L5 6" />
              </svg>
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Corner dots when selected (slide editor feel) */}
      {isSelected ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 -left-1 z-20 h-2 w-2 rounded-full border border-white bg-[#0094e8] shadow-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 -right-1 z-20 h-2 w-2 rounded-full border border-white bg-[#0094e8] shadow-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 -left-1 z-20 h-2 w-2 rounded-full border border-white bg-[#0094e8] shadow-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 -right-1 z-20 h-2 w-2 rounded-full border border-white bg-[#0094e8] shadow-xs"
          />
        </>
      ) : null}

      {children}
    </div>
  );
}
