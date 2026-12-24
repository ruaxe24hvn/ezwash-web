"use client";

import { useState } from "react";

interface CarWashTabItem {
  id: "control" | "network";
  label: string;
  body: string;
  highlights: readonly string[];
}

const CAR_WASH_TABS: readonly CarWashTabItem[] = [
  {
    id: "control",
    label: "Quản lý & Điều khiển",
    body: "Kích hoạt rửa tự động theo gói thời gian, đối soát doanh thu minh bạch theo từng lượt, theo dõi trạng thái vận hành từ xa và giảm thất thoát tiền mặt.",
    highlights: [
      "Kích hoạt theo gói thời gian",
      "Đối soát minh bạch từng lượt",
      "Giám sát từ xa, giảm thất thoát",
    ],
  },
  {
    id: "network",
    label: "Hệ thống điểm rửa xe",
    body: "Chuẩn hóa quy trình đón khách tự phục vụ nhanh gọn cho ô tô và xe máy, tối ưu lưu lượng giờ cao điểm lẫn khung giờ đêm.",
    highlights: [
      "Phục vụ ô tô & xe máy",
      "Quy trình tự phục vụ nhanh gọn",
      "Tối ưu giờ cao điểm & khung đêm",
    ],
  },
];

interface CarWashTabsProps {
  carWashUrl: string;
}

export default function CarWashTabs({ carWashUrl }: CarWashTabsProps) {
  const [activeTabId, setActiveTabId] = useState<CarWashTabItem["id"]>("control");
  const activeTab =
    CAR_WASH_TABS.find((tab) => tab.id === activeTabId) ?? CAR_WASH_TABS[0];

  return (
    <div className="mt-6">
      <div
        role="tablist"
        aria-label="Khía cạnh vận hành Rửa xe 24h"
        className="inline-flex w-full flex-wrap gap-2 rounded-2xl border border-white/80 bg-sky-50/75 p-1.5 backdrop-blur-md sm:w-auto"
      >
        {CAR_WASH_TABS.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTabId(tab.id)}
              className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary sm:flex-none ${
                isActive
                  ? "bg-ez-navy text-white shadow-sm"
                  : "text-text-secondary hover:bg-ez-ice/60 hover:text-ez-navy"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab.id}`}
        className="mt-5 rounded-2xl border border-white/85 bg-white/70 p-5 shadow-[0_4px_20px_rgba(0,148,232,0.06)] backdrop-blur-md sm:p-6"
      >
        <p className="max-w-3xl text-base leading-relaxed text-text-secondary">
          {activeTab.body}
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {activeTab.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-ez-ice/90 bg-white/85 px-3.5 py-2.5 text-sm font-medium text-ez-navy"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-ez-primary"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={carWashUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <span>Tìm hiểu Rửa xe 24h</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
          <span className="text-xs font-medium text-text-secondary">
            Mở trang thông tin chuyên biệt của Rửa xe 24h (ruaxe24h.vn)
          </span>
        </div>
      </div>
    </div>
  );
}
