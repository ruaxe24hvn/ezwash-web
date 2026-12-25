"use client";

import { useState } from "react";
import type { ProcessStepItem } from "@/lib/content-schema";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

interface CooperationProcessProps {
  steps?: readonly ProcessStepItem[];
  panelSubtitle?: string;
  ctaLabel?: string;
}

export default function CooperationProcess({
  steps = DEFAULT_SITE_CONTENT.process.steps,
  panelSubtitle = DEFAULT_SITE_CONTENT.process.panelSubtitle,
  ctaLabel = DEFAULT_SITE_CONTENT.process.ctaLabel,
}: CooperationProcessProps) {
  const safeSteps =
    steps.length > 0 ? steps : DEFAULT_SITE_CONTENT.process.steps;
  const [activeIndex, setActiveIndex] = useState(0);
  const clampedIndex = Math.min(activeIndex, safeSteps.length - 1);
  const currentStep = safeSteps[clampedIndex] ?? safeSteps[0];
  const totalStepsFormatted = String(safeSteps.length).padStart(2, "0");

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div
        role="tablist"
        aria-label="Các bước quy trình hợp tác EZ Wash"
        className="flex flex-col gap-3.5 lg:col-span-5"
      >
        {safeSteps.map((item, index) => {
          const isActive = index === clampedIndex;
          return (
            <button
              key={item.id}
              id={`process-tab-${item.step}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`process-panel-${item.step}`}
              onClick={() => setActiveIndex(index)}
              className={`water-glass group flex w-full items-start gap-4 rounded-2xl p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary sm:p-5 ${
                isActive
                  ? "!border-ez-primary/60 !bg-ez-ice/80 text-ez-navy shadow-[0_12px_32px_rgba(0,148,232,0.16)]"
                  : "text-ez-navy"
              }`}
            >
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                  isActive
                    ? "bg-ez-navy text-white"
                    : "bg-surface-muted text-ez-primary-dark group-hover:bg-ez-ice"
                }`}
              >
                {item.step}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                  Bước {item.step}
                </span>
                <span className="mt-1 block text-base font-bold leading-snug text-ez-navy">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-text-secondary">
                  {item.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <div
          id={`process-panel-${currentStep.step}`}
          role="tabpanel"
          aria-labelledby={`process-tab-${currentStep.step}`}
          className="water-glass flex h-full flex-col justify-between rounded-3xl p-6 hover:transform-none sm:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-ez-navy px-3.5 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                Bước {currentStep.step} / {totalStepsFormatted}
              </span>
              <span className="text-xs font-medium text-text-secondary">
                {panelSubtitle}
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ez-navy sm:text-[26px]">
              {currentStep.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {currentStep.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-ez-primary-dark uppercase">
                Hạng mục chính
              </h4>
              <ul className="mt-3 space-y-3">
                {currentStep.deliverables.map((deliverable, idx) => (
                  <li
                    key={`${currentStep.id}-del-${idx}`}
                    className="flex items-start gap-3 rounded-xl border border-white/85 bg-white/75 p-3.5 text-sm leading-relaxed text-ez-navy backdrop-blur-sm"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-ez-primary"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-ez-sky/60 bg-white/85 px-4 py-3.5 backdrop-blur-sm">
              <p className="text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                Kết quả đầu ra
              </p>
              <p className="mt-1 text-sm font-medium text-ez-navy">
                {currentStep.outcome}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="#lien-he"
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
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>

              <div className="flex items-center gap-2">
                {safeSteps.map((dot, idx) => (
                  <button
                    key={dot.id}
                    type="button"
                    aria-label={`Chuyển đến Bước ${dot.step}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-2.5 rounded-full transition-all before:absolute before:-inset-2 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary ${
                      idx === clampedIndex
                        ? "w-7 bg-ez-primary"
                        : "w-2.5 bg-ez-sky/70 hover:bg-ez-primary/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
