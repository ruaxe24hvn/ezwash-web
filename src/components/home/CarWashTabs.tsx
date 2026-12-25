"use client";

import { useState } from "react";
import { isSafeUrl, type CarWashTabItem } from "@/lib/content-schema";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

interface CarWashTabsProps {
  carWashUrl?: string;
  ctaLabel?: string;
  ctaNote?: string;
  tabs?: readonly CarWashTabItem[];
}

export default function CarWashTabs({
  carWashUrl = DEFAULT_SITE_CONTENT.ecosystem.mainCard.ctaUrl,
  ctaLabel = DEFAULT_SITE_CONTENT.ecosystem.mainCard.ctaLabel,
  ctaNote = DEFAULT_SITE_CONTENT.ecosystem.mainCard.ctaNote,
  tabs = DEFAULT_SITE_CONTENT.ecosystem.mainCard.tabs,
}: CarWashTabsProps) {
  const safeTabs =
    tabs.length > 0 ? tabs : DEFAULT_SITE_CONTENT.ecosystem.mainCard.tabs;
  const [activeTabId, setActiveTabId] = useState<string>(safeTabs[0].id);
  const activeTab =
    safeTabs.find((tab) => tab.id === activeTabId) ?? safeTabs[0];
  const safeUrl = isSafeUrl(carWashUrl)
    ? carWashUrl
    : DEFAULT_SITE_CONTENT.ecosystem.mainCard.ctaUrl;

  return (
    <div className="mt-6">
      <div
        role="tablist"
        aria-label="Khía cạnh vận hành Rửa xe 24h"
        className="inline-flex w-full flex-wrap gap-2 rounded-2xl border border-white/80 bg-sky-50/75 p-1.5 backdrop-blur-md sm:w-auto"
      >
        {safeTabs.map((tab) => {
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
          {activeTab.highlights.map((item, idx) => (
            <li
              key={`${activeTab.id}-hl-${idx}`}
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
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <span>{ctaLabel}</span>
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
          {ctaNote ? (
            <span className="text-xs font-medium text-text-secondary">
              {ctaNote}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
