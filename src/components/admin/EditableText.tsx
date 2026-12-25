"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

interface EditableTextProps {
  value: string;
  onChange: (nextValue: string) => void;
  onSelect?: () => void;
  isSelected?: boolean;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  as?: ElementType;
  dark?: boolean;
  className?: string;
}

export default function EditableText({
  value,
  onChange,
  onSelect,
  isSelected = false,
  label,
  placeholder = "Nhấp để nhập nội dung...",
  multiline = false,
  as: Tag = "span",
  dark = false,
  className = "",
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isEditing) return;
    if (multiline && textareaRef.current) {
      const el = textareaRef.current;
      el.focus();
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
      const end = el.value.length;
      el.setSelectionRange(end, end);
    } else if (!multiline && inputRef.current) {
      const el = inputRef.current;
      el.focus();
      const end = el.value.length;
      el.setSelectionRange(end, end);
    }
  }, [isEditing, multiline]);

  useEffect(() => {
    if (!isEditing || !multiline || !textareaRef.current) return;
    const el = textareaRef.current;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value, isEditing, multiline]);

  const ringClass = dark
    ? "outline-2 outline-dashed outline-[#7cc8f0]/80 bg-white/10"
    : "outline-2 outline-dashed outline-[#0094e8]/75 bg-[#0094e8]/[0.05]";

  if (isEditing) {
    if (multiline) {
      return (
        <span className="relative block w-full">
          <span className="pointer-events-none absolute -top-5 left-0 z-30 rounded bg-[#0094e8] px-1.5 py-0.5 text-[10px] font-semibold tracking-normal text-white normal-case shadow-sm whitespace-nowrap">
            {label}
          </span>
          <textarea
            ref={textareaRef}
            value={value}
            rows={1}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            onBlur={() => setIsEditing(false)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.stopPropagation();
              if (e.key === "Escape") {
                setIsEditing(false);
              }
            }}
            className={`block w-full resize-none overflow-hidden rounded-md border-0 p-0 text-inherit outline-2 outline-[#0094e8] outline-offset-2 focus:outline-2 focus:outline-[#0094e8] ${
              dark ? "bg-white/10 text-white placeholder:text-white/50" : "bg-[#0094e8]/[0.06] text-inherit placeholder:text-slate-400"
            } ${className}`}
          />
        </span>
      );
    }

    return (
      <span className="relative inline-block max-w-full align-baseline w-full">
        <span className="pointer-events-none absolute -top-5 left-0 z-30 rounded bg-[#0094e8] px-1.5 py-0.5 text-[10px] font-semibold tracking-normal text-white normal-case shadow-sm whitespace-nowrap">
          {label}
        </span>
        <input
          ref={inputRef}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setIsEditing(false)}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter" || e.key === "Escape") {
              setIsEditing(false);
            }
          }}
          className={`w-full rounded-md border-0 p-0 text-inherit outline-2 outline-[#0094e8] outline-offset-2 focus:outline-2 focus:outline-[#0094e8] ${
            dark ? "bg-white/10 text-white placeholder:text-white/50" : "bg-[#0094e8]/[0.06] text-inherit placeholder:text-slate-400"
          } ${className}`}
        />
      </span>
    );
  }

  return (
    <Tag
      role="button"
      tabIndex={0}
      title={`Nhấp để sửa: ${label}`}
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        onSelect?.();
        setIsEditing(true);
      }}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onSelect?.();
          setIsEditing(true);
        }
      }}
      className={`group/edit relative cursor-text rounded-md transition-all outline-offset-4 ${
        isSelected
          ? ringClass
          : dark
            ? "hover:outline-2 hover:outline-dashed hover:outline-[#7cc8f0]/60"
            : "hover:outline-2 hover:outline-dashed hover:outline-[#0094e8]/55"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-5 left-0 z-20 rounded bg-[#001c48] px-1.5 py-0.5 text-[10px] font-semibold leading-none tracking-normal text-white normal-case shadow-sm whitespace-nowrap transition-opacity ${
          isSelected
            ? "opacity-100"
            : "opacity-0 group-hover/edit:opacity-100"
        }`}
      >
        {label}
      </span>
      {value || (
        <span className={dark ? "text-white/45 italic" : "text-slate-400 italic"}>
          {placeholder}
        </span>
      )}
    </Tag>
  );
}
