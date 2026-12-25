"use client";

import { useEffect, useState } from "react";

interface LeadItem {
  id: string;
  full_name: string;
  phone: string;
  interest: string;
  note: string | null;
  source: string;
  created_at: string;
}

interface LeadsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function LeadsDrawer({ open, onClose }: LeadsDrawerProps) {
  const [loading, setLoading] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [leads, setLeads] = useState<LeadItem[]>([]);

  async function refreshLeads() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as {
        configured?: boolean;
        leads?: LeadItem[];
        error?: string;
      } | null;

      if (!res.ok) {
        setError(data?.error ?? "Không thể tải danh sách khách liên hệ.");
        return;
      }

      setConfigured(Boolean(data?.configured));
      setLeads(Array.isArray(data?.leads) ? data.leads : []);
    } catch {
      setError("Không thể kết nối máy chủ để tải dữ liệu.");
    } finally {
      setLoading(false);
    }
  }

  function fetchLeads() {
    void refreshLeads();
  }

  useEffect(() => {
    if (!open) return;
    let active = true;
    const controller = new AbortController();

    fetch("/api/admin/leads", { cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as {
          configured?: boolean;
          leads?: LeadItem[];
          error?: string;
        } | null;
        if (!active) return;
        if (!res.ok) {
          setError(data?.error ?? "Không thể tải danh sách khách liên hệ.");
          return;
        }
        setError(null);
        setConfigured(Boolean(data?.configured));
        setLeads(Array.isArray(data?.leads) ? data.leads : []);
      })
      .catch((err) => {
        if (!active || (err as DOMException)?.name === "AbortError") return;
        setError("Không thể kết nối máy chủ để tải dữ liệu.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#001230]/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Danh sách khách liên hệ"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#dce7f2] px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-[#001c48]">
              Khách liên hệ tư vấn
            </h2>
            <p className="text-xs text-[#3b5272]">
              50 yêu cầu gửi gần nhất từ biểu mẫu trang chủ
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => void fetchLeads()}
              disabled={loading}
              title="Làm mới"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce7f2] text-[#3b5272] hover:bg-[#f4faff] hover:text-[#001c48] disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              >
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#dce7f2] text-[#3b5272] hover:bg-[#f4faff] hover:text-[#001c48]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading && leads.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#3b5272]">
              Đang tải dữ liệu...
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
              {error}
            </div>
          ) : configured === false ? (
            <div className="rounded-2xl border border-[#d8e9f6] bg-[#f4faff] p-5 text-xs leading-relaxed text-[#3b5272]">
              <p className="font-bold text-[#001c48]">
                Chưa kết nối Supabase
              </p>
              <p className="mt-1.5">
                Khi cấu hình{" "}
                <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                  SUPABASE_URL
                </code>{" "}
                và{" "}
                <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                  SUPABASE_SERVICE_ROLE_KEY
                </code>
                , toàn bộ yêu cầu tư vấn từ trang chủ sẽ hiển thị trực tiếp tại
                đây.
              </p>
            </div>
          ) : leads.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#dce7f2] p-8 text-center text-sm text-[#3b5272]">
              Chưa có yêu cầu tư vấn nào được gửi.
            </div>
          ) : (
            <ul className="space-y-3">
              {leads.map((lead) => (
                <li
                  key={lead.id}
                  className="rounded-2xl border border-[#dce7f2] bg-[#f8fbff] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-[#001c48]">
                      {lead.full_name}
                    </p>
                    <span className="shrink-0 text-[10px] font-medium text-[#3b5272]">
                      {new Date(lead.created_at).toLocaleString("vi-VN")}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#006ba8]">
                    {lead.phone}
                  </p>
                  <span className="mt-2 inline-flex rounded-full bg-[#dcf4fc] px-2.5 py-0.5 text-[11px] font-semibold text-[#006ba8]">
                    {lead.interest}
                  </span>
                  {lead.note ? (
                    <p className="mt-2 text-xs leading-relaxed text-[#3b5272]">
                      {lead.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
