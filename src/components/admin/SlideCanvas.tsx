"use client";

import { useState } from "react";
import CmsImage from "@/components/CmsImage";
import {
  deriveContactLinks,
  type EcosystemIcon,
  type SiteContent,
} from "@/lib/content-schema";
import EditableBlock from "./EditableBlock";
import EditableText from "./EditableText";
import {
  createUid,
  SLIDE_DEFINITIONS,
  selectionMatches,
  type SelectionTarget,
  type SlideId,
} from "./types";

interface SlideCanvasProps {
  content: SiteContent;
  activeSlideId: SlideId;
  selectedTarget: SelectionTarget | null;
  onSelectTarget: (target: SelectionTarget) => void;
  onUpdateContent: (updater: (draft: SiteContent) => SiteContent) => void;
  onNavigateSlide: (slideId: SlideId) => void;
}

function CardIcon({ icon }: { icon: EcosystemIcon }) {
  if (icon === "droplet") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        <path d="M9.5 14.5a3 3 0 0 0 3 3" />
      </svg>
    );
  }
  if (icon === "sparkles") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
        <path d="M12 3l1.9 5.8L19.7 10.7l-5.8 1.9L12 18.4l-1.9-5.8-5.8-1.9 5.8-1.9z" />
      </svg>
    );
  }
  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
      <rect width="18" height="20" x="3" y="2" rx="3" />
      <circle cx="12" cy="13" r="5" />
      <path d="M8 6h.01" />
      <path d="M12 6h.01" />
    </svg>
  );
}

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function SlideCanvas({
  content,
  activeSlideId,
  selectedTarget,
  onSelectTarget,
  onUpdateContent,
  onNavigateSlide,
}: SlideCanvasProps) {
  const [zoom, setZoom] = useState<"fit" | "85" | "100">("fit");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [activeEcoTabIdx, setActiveEcoTabIdx] = useState(0);
  const [activeProcessIdx, setActiveProcessIdx] = useState(0);
  const [activeInsightCat, setActiveInsightCat] = useState("Tất cả");

  const slideIndex = SLIDE_DEFINITIONS.findIndex((s) => s.id === activeSlideId);
  const activeSlide = SLIDE_DEFINITIONS[slideIndex] ?? SLIDE_DEFINITIONS[0];
  const isSectionHidden = content.layout.hiddenSections.includes(
    activeSlide.sectionId
  );

  const safeEcoTabIdx = Math.min(
    activeEcoTabIdx,
    Math.max(0, content.ecosystem.mainCard.tabs.length - 1)
  );
  const activeEcoTab = content.ecosystem.mainCard.tabs[safeEcoTabIdx];

  const safeProcIdx = Math.min(
    activeProcessIdx,
    Math.max(0, content.process.steps.length - 1)
  );
  const activeStep = content.process.steps[safeProcIdx];

  const contactLinks = deriveContactLinks(content.brand.contact);
  const insightCats = [
    "Tất cả",
    ...content.insights.categories.filter((c) => c.trim() && c !== "Tất cả"),
  ];
  const effectiveInsightCat = insightCats.includes(activeInsightCat)
    ? activeInsightCat
    : "Tất cả";
  const visibleArticles =
    effectiveInsightCat === "Tất cả"
      ? content.insights.articles.map((a, idx) => ({ article: a, idx }))
      : content.insights.articles
          .map((a, idx) => ({ article: a, idx }))
          .filter(({ article }) => article.category === effectiveInsightCat);

  const zoomClass =
    zoom === "85" ? "scale-[0.88] origin-top" : zoom === "100" ? "" : "";
  const containerWidthClass =
    viewport === "mobile" ? "max-w-[400px]" : "max-w-[1040px]";

  function renderSlideContent() {
    if (activeSlideId === "hero") {
      return (
        <div
          onClick={() =>
            onSelectTarget({ kind: "slide", slideId: "hero" })
          }
          className="water-bg-dark relative p-6 text-white sm:p-9 lg:p-11"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="water-orb-dark-primary absolute -top-24 -right-20 h-[360px] w-[360px] rounded-full blur-3xl" />
            <div className="water-orb-dark-sky absolute -bottom-24 -left-20 h-[320px] w-[320px] rounded-full blur-3xl" />
          </div>

          <div
            className={`relative grid items-center gap-8 ${
              viewport === "mobile"
                ? "grid-cols-1"
                : "grid-cols-1 lg:grid-cols-12 lg:gap-10"
            }`}
          >
            <div className={viewport === "mobile" ? "" : "lg:col-span-6"}>
              <EditableBlock
                dark
                label="Nhãn thương hiệu"
                isSelected={selectionMatches(selectedTarget, {
                  kind: "hero-badge",
                })}
                onSelect={() => onSelectTarget({ kind: "hero-badge" })}
                className="inline-block rounded-full"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#dcf4fc] backdrop-blur-md">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#7cc8f0]" />
                  <EditableText
                    dark
                    label="Nhãn trên tiêu đề"
                    value={content.hero.badge}
                    isSelected={selectionMatches(selectedTarget, {
                      kind: "hero-badge",
                    })}
                    onSelect={() => onSelectTarget({ kind: "hero-badge" })}
                    onChange={(v) =>
                      onUpdateContent((d) => ({
                        ...d,
                        hero: { ...d.hero, badge: v },
                      }))
                    }
                  />
                </div>
              </EditableBlock>

              <div className="mt-5">
                <EditableText
                  as="h1"
                  dark
                  multiline
                  label="Tiêu đề chính (H1)"
                  value={content.hero.headline}
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "hero-headline",
                  })}
                  onSelect={() => onSelectTarget({ kind: "hero-headline" })}
                  onChange={(v) =>
                    onUpdateContent((d) => ({
                      ...d,
                      hero: { ...d.hero, headline: v },
                    }))
                  }
                  className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl"
                />
              </div>

              <div className="mt-4">
                <EditableText
                  as="p"
                  dark
                  multiline
                  label="Mô tả Hero"
                  value={content.hero.subheadline}
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "hero-subheadline",
                  })}
                  onSelect={() => onSelectTarget({ kind: "hero-subheadline" })}
                  onChange={(v) =>
                    onUpdateContent((d) => ({
                      ...d,
                      hero: { ...d.hero, subheadline: v },
                    }))
                  }
                  className="text-sm leading-relaxed text-white/85 sm:text-[15px]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <EditableBlock
                  dark
                  label="Nút chính"
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "hero-primary-cta",
                  })}
                  onSelect={() => onSelectTarget({ kind: "hero-primary-cta" })}
                  className="rounded-full"
                >
                  <div className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0094e8] px-5 text-xs font-semibold text-white shadow-lg sm:text-sm">
                    <EditableText
                      dark
                      label="Nhãn nút chính"
                      value={content.hero.primaryCta.label}
                      onSelect={() =>
                        onSelectTarget({ kind: "hero-primary-cta" })
                      }
                      onChange={(v) =>
                        onUpdateContent((d) => ({
                          ...d,
                          hero: {
                            ...d.hero,
                            primaryCta: { ...d.hero.primaryCta, label: v },
                          },
                        }))
                      }
                    />
                    <span>↗</span>
                  </div>
                </EditableBlock>

                <EditableBlock
                  dark
                  label="Nút phụ"
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "hero-secondary-cta",
                  })}
                  onSelect={() =>
                    onSelectTarget({ kind: "hero-secondary-cta" })
                  }
                  className="rounded-full"
                >
                  <div className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 text-xs font-semibold text-white sm:text-sm">
                    <EditableText
                      dark
                      label="Nhãn nút phụ"
                      value={content.hero.secondaryCta.label}
                      onSelect={() =>
                        onSelectTarget({ kind: "hero-secondary-cta" })
                      }
                      onChange={(v) =>
                        onUpdateContent((d) => ({
                          ...d,
                          hero: {
                            ...d.hero,
                            secondaryCta: { ...d.hero.secondaryCta, label: v },
                          },
                        }))
                      }
                    />
                    <span>→</span>
                  </div>
                </EditableBlock>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {content.hero.metrics.map((metric, idx) => (
                  <EditableBlock
                    key={metric.id}
                    dark
                    label={`Chỉ số #${idx + 1}`}
                    isSelected={selectionMatches(selectedTarget, {
                      kind: "hero-metric",
                      index: idx,
                    })}
                    onSelect={() =>
                      onSelectTarget({ kind: "hero-metric", index: idx })
                    }
                    onMoveUp={
                      idx > 0
                        ? () =>
                            onUpdateContent((d) => ({
                              ...d,
                              hero: {
                                ...d.hero,
                                metrics: moveItem(d.hero.metrics, idx, idx - 1),
                              },
                            }))
                        : undefined
                    }
                    onMoveDown={
                      idx < content.hero.metrics.length - 1
                        ? () =>
                            onUpdateContent((d) => ({
                              ...d,
                              hero: {
                                ...d.hero,
                                metrics: moveItem(d.hero.metrics, idx, idx + 1),
                              },
                            }))
                        : undefined
                    }
                    onDelete={() => {
                      onUpdateContent((d) => ({
                        ...d,
                        hero: {
                          ...d.hero,
                          metrics: d.hero.metrics.filter((_, i) => i !== idx),
                        },
                      }));
                      onSelectTarget({ kind: "slide", slideId: "hero" });
                    }}
                    disableDelete={content.hero.metrics.length <= 1}
                    className="rounded-2xl"
                  >
                    <div className="water-glass-dark rounded-2xl px-3.5 py-3 hover:transform-none">
                      <EditableText
                        dark
                        label="Giá trị"
                        value={metric.value}
                        onSelect={() =>
                          onSelectTarget({ kind: "hero-metric", index: idx })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            hero: {
                              ...d.hero,
                              metrics: d.hero.metrics.map((m, i) =>
                                i === idx ? { ...m, value: v } : m
                              ),
                            },
                          }))
                        }
                        className="text-lg font-extrabold text-white"
                      />
                      <div className="mt-0.5">
                        <EditableText
                          dark
                          label="Mô tả ngắn"
                          value={metric.label}
                          onSelect={() =>
                            onSelectTarget({ kind: "hero-metric", index: idx })
                          }
                          onChange={(v) =>
                            onUpdateContent((d) => ({
                              ...d,
                              hero: {
                                ...d.hero,
                                metrics: d.hero.metrics.map((m, i) =>
                                  i === idx ? { ...m, label: v } : m
                                ),
                              },
                            }))
                          }
                          className="text-[11px] font-medium text-[#dcf4fc]/90"
                        />
                      </div>
                    </div>
                  </EditableBlock>
                ))}
              </div>
              {content.hero.metrics.length < 4 ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const nextIdx = content.hero.metrics.length;
                    onUpdateContent((d) => ({
                      ...d,
                      hero: {
                        ...d.hero,
                        metrics: [
                          ...d.hero.metrics,
                          {
                            id: createUid("metric"),
                            value: "100%",
                            label: "Minh bạch doanh thu",
                          },
                        ],
                      },
                    }));
                    onSelectTarget({ kind: "hero-metric", index: nextIdx });
                  }}
                  className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-dashed border-white/35 bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#dcf4fc] hover:bg-white/15"
                >
                  + Thêm chỉ số
                </button>
              ) : null}
            </div>

            <div className={viewport === "mobile" ? "" : "lg:col-span-6"}>
              <div className="water-glass-dark rounded-[26px] p-2.5 hover:transform-none">
                <EditableBlock
                  dark
                  label="Ảnh bìa Hero (nhấp để đổi ảnh)"
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "hero-image",
                  })}
                  onSelect={() => onSelectTarget({ kind: "hero-image" })}
                  className="rounded-2xl"
                >
                  <div className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#001230]">
                    <CmsImage
                      src={content.hero.heroImage}
                      alt={content.hero.heroImageAlt}
                      fill
                      sizes="520px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#001230]/55 via-transparent to-transparent p-3 opacity-0 transition-opacity hover:opacity-100">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#001c48] shadow">
                        Đổi ảnh / Tải ảnh mới
                      </span>
                    </div>
                  </div>
                </EditableBlock>

                <EditableBlock
                  dark
                  label="Thẻ mô hình chủ lực"
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "hero-feature-card",
                  })}
                  onSelect={() => onSelectTarget({ kind: "hero-feature-card" })}
                  className="mt-2.5 rounded-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/95 px-4 py-3 text-[#001c48]">
                    <div className="min-w-0 flex-1">
                      <EditableText
                        label="Nhãn nhỏ"
                        value={content.hero.featureCardEyebrow}
                        onSelect={() =>
                          onSelectTarget({ kind: "hero-feature-card" })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            hero: { ...d.hero, featureCardEyebrow: v },
                          }))
                        }
                        className="block text-[10px] font-bold tracking-wider text-[#006ba8] uppercase"
                      />
                      <EditableText
                        label="Tiêu đề thẻ"
                        value={content.hero.featureCardTitle}
                        onSelect={() =>
                          onSelectTarget({ kind: "hero-feature-card" })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            hero: { ...d.hero, featureCardTitle: v },
                          }))
                        }
                        className="block text-sm font-bold text-[#001c48]"
                      />
                    </div>
                    <span className="inline-flex h-8 shrink-0 items-center rounded-full bg-[#001c48] px-3.5 text-[11px] font-semibold text-white">
                      {content.hero.featureCardCtaLabel} ↗
                    </span>
                  </div>
                </EditableBlock>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeSlideId === "ecosystem-main") {
      return (
        <div
          onClick={() =>
            onSelectTarget({ kind: "slide", slideId: "ecosystem-main" })
          }
          className="water-bg-light p-6 sm:p-9 lg:p-11"
        >
          <EditableBlock
            label="Tiêu đề khối Hệ sinh thái"
            isSelected={selectionMatches(selectedTarget, {
              kind: "eco-header",
            })}
            onSelect={() => onSelectTarget({ kind: "eco-header" })}
            className="max-w-3xl rounded-2xl p-1"
          >
            <EditableText
              label="Nhãn mục"
              value={content.ecosystem.eyebrow}
              onSelect={() => onSelectTarget({ kind: "eco-header" })}
              onChange={(v) =>
                onUpdateContent((d) => ({
                  ...d,
                  ecosystem: { ...d.ecosystem, eyebrow: v },
                }))
              }
              className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase"
            />
            <div className="mt-2">
              <EditableText
                as="h2"
                multiline
                label="Tiêu đề khối"
                value={content.ecosystem.headline}
                onSelect={() => onSelectTarget({ kind: "eco-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: { ...d.ecosystem, headline: v },
                  }))
                }
                className="text-2xl font-extrabold leading-tight text-[#001c48] sm:text-3xl"
              />
            </div>
            <div className="mt-2.5">
              <EditableText
                as="p"
                multiline
                label="Mô tả khối"
                value={content.ecosystem.description}
                onSelect={() => onSelectTarget({ kind: "eco-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: { ...d.ecosystem, description: v },
                  }))
                }
                className="text-sm leading-relaxed text-[#3b5272]"
              />
            </div>
          </EditableBlock>

          <div className="water-glass mt-7 rounded-3xl p-5 hover:transform-none sm:p-7">
            <EditableBlock
              label="Thông tin thẻ chủ lực"
              isSelected={selectionMatches(selectedTarget, {
                kind: "eco-main-header",
              })}
              onSelect={() => onSelectTarget({ kind: "eco-main-header" })}
              className="rounded-2xl p-1"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-[#001c48] px-3 py-1 text-[11px] font-semibold text-white uppercase">
                  <EditableText
                    dark
                    label="Nhãn chính"
                    value={content.ecosystem.mainCard.badgePrimary}
                    onSelect={() =>
                      onSelectTarget({ kind: "eco-main-header" })
                    }
                    onChange={(v) =>
                      onUpdateContent((d) => ({
                        ...d,
                        ecosystem: {
                          ...d.ecosystem,
                          mainCard: { ...d.ecosystem.mainCard, badgePrimary: v },
                        },
                      }))
                    }
                  />
                </span>
                <span className="inline-flex rounded-full border border-[#7cc8f0] bg-white px-3 py-1 text-[11px] font-semibold text-[#006ba8]">
                  <EditableText
                    label="Nhãn phụ"
                    value={content.ecosystem.mainCard.badgeSecondary}
                    onSelect={() =>
                      onSelectTarget({ kind: "eco-main-header" })
                    }
                    onChange={(v) =>
                      onUpdateContent((d) => ({
                        ...d,
                        ecosystem: {
                          ...d.ecosystem,
                          mainCard: {
                            ...d.ecosystem.mainCard,
                            badgeSecondary: v,
                          },
                        },
                      }))
                    }
                  />
                </span>
              </div>
              <div className="mt-3">
                <EditableText
                  as="h3"
                  multiline
                  label="Tiêu đề thẻ Rửa xe 24h"
                  value={content.ecosystem.mainCard.title}
                  onSelect={() => onSelectTarget({ kind: "eco-main-header" })}
                  onChange={(v) =>
                    onUpdateContent((d) => ({
                      ...d,
                      ecosystem: {
                        ...d.ecosystem,
                        mainCard: { ...d.ecosystem.mainCard, title: v },
                      },
                    }))
                  }
                  className="text-xl font-extrabold text-[#001c48] sm:text-2xl"
                />
              </div>
            </EditableBlock>

            {/* Tab selector */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/80 bg-sky-50/80 p-1.5">
                {content.ecosystem.mainCard.tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveEcoTabIdx(idx);
                      onSelectTarget({ kind: "eco-main-tab", index: idx });
                    }}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      idx === safeEcoTabIdx
                        ? "bg-[#001c48] text-white shadow-sm"
                        : "text-[#3b5272] hover:bg-[#dcf4fc] hover:text-[#001c48]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx = content.ecosystem.mainCard.tabs.length;
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        tabs: [
                          ...d.ecosystem.mainCard.tabs,
                          {
                            id: createUid("tab"),
                            label: `Tab mới ${nextIdx + 1}`,
                            body: "Nhập mô tả tính năng hoặc lợi ích nổi bật tại đây.",
                            highlights: ["Điểm nổi bật 1", "Điểm nổi bật 2"],
                          },
                        ],
                      },
                    },
                  }));
                  setActiveEcoTabIdx(nextIdx);
                  onSelectTarget({ kind: "eco-main-tab", index: nextIdx });
                }}
                className="rounded-xl border border-dashed border-[#0094e8]/50 bg-[#f4faff] px-3 py-2 text-xs font-semibold text-[#006ba8] hover:bg-[#dcf4fc]"
              >
                + Thêm tab
              </button>
            </div>

            {activeEcoTab ? (
              <EditableBlock
                label={`Tab đang mở: ${activeEcoTab.label}`}
                isSelected={selectionMatches(selectedTarget, {
                  kind: "eco-main-tab",
                  index: safeEcoTabIdx,
                })}
                onSelect={() =>
                  onSelectTarget({ kind: "eco-main-tab", index: safeEcoTabIdx })
                }
                onDelete={() => {
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        tabs: d.ecosystem.mainCard.tabs.filter(
                          (_, i) => i !== safeEcoTabIdx
                        ),
                      },
                    },
                  }));
                  setActiveEcoTabIdx(Math.max(0, safeEcoTabIdx - 1));
                  onSelectTarget({
                    kind: "slide",
                    slideId: "ecosystem-main",
                  });
                }}
                disableDelete={content.ecosystem.mainCard.tabs.length <= 1}
                className="mt-4 rounded-2xl"
              >
                <div className="rounded-2xl border border-white/90 bg-white/80 p-5 shadow-xs">
                  <EditableText
                    label="Mô tả tab"
                    multiline
                    value={activeEcoTab.body}
                    onSelect={() =>
                      onSelectTarget({
                        kind: "eco-main-tab",
                        index: safeEcoTabIdx,
                      })
                    }
                    onChange={(v) =>
                      onUpdateContent((d) => ({
                        ...d,
                        ecosystem: {
                          ...d.ecosystem,
                          mainCard: {
                            ...d.ecosystem.mainCard,
                            tabs: d.ecosystem.mainCard.tabs.map((t, i) =>
                              i === safeEcoTabIdx ? { ...t, body: v } : t
                            ),
                          },
                        },
                      }))
                    }
                    className="text-sm leading-relaxed text-[#3b5272]"
                  />

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {activeEcoTab.highlights.map((hl, hlIdx) => (
                      <div
                        key={hlIdx}
                        className="flex items-center gap-2 rounded-xl border border-[#dcf4fc] bg-white px-3 py-2 text-xs font-medium text-[#001c48]"
                      >
                        <span className="text-[#0094e8]">✓</span>
                        <EditableText
                          label={`Điểm nổi bật #${hlIdx + 1}`}
                          value={hl}
                          onSelect={() =>
                            onSelectTarget({
                              kind: "eco-main-tab",
                              index: safeEcoTabIdx,
                            })
                          }
                          onChange={(v) =>
                            onUpdateContent((d) => ({
                              ...d,
                              ecosystem: {
                                ...d.ecosystem,
                                mainCard: {
                                  ...d.ecosystem.mainCard,
                                  tabs: d.ecosystem.mainCard.tabs.map((t, i) =>
                                    i === safeEcoTabIdx
                                      ? {
                                          ...t,
                                          highlights: t.highlights.map((x, j) =>
                                            j === hlIdx ? v : x
                                          ),
                                        }
                                      : t
                                  ),
                                },
                              },
                            }))
                          }
                          className="flex-1"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </EditableBlock>
            ) : null}

            <EditableBlock
              label="Nút liên kết Rửa xe 24h"
              isSelected={selectionMatches(selectedTarget, {
                kind: "eco-main-cta",
              })}
              onSelect={() => onSelectTarget({ kind: "eco-main-cta" })}
              className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-2xl p-1"
            >
              <span className="inline-flex h-10 items-center rounded-full bg-[#0094e8] px-5 text-xs font-semibold text-white">
                {content.ecosystem.mainCard.ctaLabel} ↗
              </span>
              <span className="text-xs text-[#3b5272]">
                {content.ecosystem.mainCard.ctaNote}
              </span>
            </EditableBlock>
          </div>
        </div>
      );
    }

    if (activeSlideId === "ecosystem-cards") {
      return (
        <div
          onClick={() =>
            onSelectTarget({ kind: "slide", slideId: "ecosystem-cards" })
          }
          className="water-bg-light p-6 sm:p-9 lg:p-11"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase">
                {content.ecosystem.eyebrow} · Các mảng bổ trợ
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#001c48] sm:text-3xl">
                Thẻ dịch vụ &amp; sản phẩm trong hệ sinh thái
              </h2>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const nextIdx = content.ecosystem.secondaryCards.length;
                onUpdateContent((d) => ({
                  ...d,
                  ecosystem: {
                    ...d.ecosystem,
                    secondaryCards: [
                      ...d.ecosystem.secondaryCards,
                      {
                        id: createUid("card"),
                        badge: `Mảng ${String(nextIdx + 2).padStart(2, "0")}`,
                        icon: "sparkles",
                        title: "Mảng dịch vụ mới EZ Wash",
                        description:
                          "Mô tả ngắn về mô hình hoặc dòng sản phẩm mới trong hệ sinh thái.",
                        benefits: [
                          "Ưu điểm nổi bật 1",
                          "Ưu điểm nổi bật 2",
                        ],
                        ctaLabel: "Nhận tư vấn ngay",
                        ctaHref: "#lien-he",
                        ctaExternal: false,
                      },
                    ],
                  },
                }));
                onSelectTarget({ kind: "eco-card", index: nextIdx });
              }}
              className="rounded-full bg-[#001c48] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0094e8]"
            >
              + Thêm mảng dịch vụ
            </button>
          </div>

          <div
            className={`mt-7 grid gap-6 ${
              viewport === "mobile"
                ? "grid-cols-1"
                : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {content.ecosystem.secondaryCards.map((card, idx) => (
              <EditableBlock
                key={card.id}
                label={`Thẻ: ${card.badge}`}
                isSelected={selectionMatches(selectedTarget, {
                  kind: "eco-card",
                  index: idx,
                })}
                onSelect={() =>
                  onSelectTarget({ kind: "eco-card", index: idx })
                }
                onMoveUp={
                  idx > 0
                    ? () =>
                        onUpdateContent((d) => ({
                          ...d,
                          ecosystem: {
                            ...d.ecosystem,
                            secondaryCards: moveItem(
                              d.ecosystem.secondaryCards,
                              idx,
                              idx - 1
                            ),
                          },
                        }))
                    : undefined
                }
                onMoveDown={
                  idx < content.ecosystem.secondaryCards.length - 1
                    ? () =>
                        onUpdateContent((d) => ({
                          ...d,
                          ecosystem: {
                            ...d.ecosystem,
                            secondaryCards: moveItem(
                              d.ecosystem.secondaryCards,
                              idx,
                              idx + 1
                            ),
                          },
                        }))
                    : undefined
                }
                onDuplicate={() => {
                  const clone = { ...card, id: createUid("card") };
                  onUpdateContent((d) => {
                    const next = [...d.ecosystem.secondaryCards];
                    next.splice(idx + 1, 0, clone);
                    return {
                      ...d,
                      ecosystem: { ...d.ecosystem, secondaryCards: next },
                    };
                  });
                  onSelectTarget({ kind: "eco-card", index: idx + 1 });
                }}
                onDelete={() => {
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.filter(
                        (_, i) => i !== idx
                      ),
                    },
                  }));
                  onSelectTarget({
                    kind: "slide",
                    slideId: "ecosystem-cards",
                  });
                }}
                disableDelete={content.ecosystem.secondaryCards.length <= 1}
                className="rounded-3xl"
              >
                <article className="water-glass flex h-full flex-col justify-between rounded-3xl p-6 hover:transform-none">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-[#dcf4fc] px-3 py-1 text-[11px] font-bold text-[#006ba8] uppercase">
                        <EditableText
                          label="Nhãn thẻ"
                          value={card.badge}
                          onSelect={() =>
                            onSelectTarget({ kind: "eco-card", index: idx })
                          }
                          onChange={(v) =>
                            onUpdateContent((d) => ({
                              ...d,
                              ecosystem: {
                                ...d.ecosystem,
                                secondaryCards: d.ecosystem.secondaryCards.map(
                                  (c, i) =>
                                    i === idx ? { ...c, badge: v } : c
                                ),
                              },
                            }))
                          }
                        />
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#006ba8]">
                        <CardIcon icon={card.icon} />
                      </span>
                    </div>

                    <div className="mt-4">
                      <EditableText
                        as="h3"
                        multiline
                        label="Tiêu đề thẻ"
                        value={card.title}
                        onSelect={() =>
                          onSelectTarget({ kind: "eco-card", index: idx })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            ecosystem: {
                              ...d.ecosystem,
                              secondaryCards: d.ecosystem.secondaryCards.map(
                                (c, i) => (i === idx ? { ...c, title: v } : c)
                              ),
                            },
                          }))
                        }
                        className="text-xl font-extrabold text-[#001c48]"
                      />
                    </div>

                    <div className="mt-2.5">
                      <EditableText
                        as="p"
                        multiline
                        label="Mô tả thẻ"
                        value={card.description}
                        onSelect={() =>
                          onSelectTarget({ kind: "eco-card", index: idx })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            ecosystem: {
                              ...d.ecosystem,
                              secondaryCards: d.ecosystem.secondaryCards.map(
                                (c, i) =>
                                  i === idx ? { ...c, description: v } : c
                              ),
                            },
                          }))
                        }
                        className="text-sm leading-relaxed text-[#3b5272]"
                      />
                    </div>

                    <ul className="mt-4 space-y-2">
                      {card.benefits.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2 text-xs font-medium text-[#001c48]"
                        >
                          <span className="mt-0.5 text-[#0094e8]">✓</span>
                          <EditableText
                            label={`Lợi ích #${bIdx + 1}`}
                            value={b}
                            onSelect={() =>
                              onSelectTarget({ kind: "eco-card", index: idx })
                            }
                            onChange={(v) =>
                              onUpdateContent((d) => ({
                                ...d,
                                ecosystem: {
                                  ...d.ecosystem,
                                  secondaryCards:
                                    d.ecosystem.secondaryCards.map((c, i) =>
                                      i === idx
                                        ? {
                                            ...c,
                                            benefits: c.benefits.map((x, j) =>
                                              j === bIdx ? v : x
                                            ),
                                          }
                                        : c
                                    ),
                                },
                              }))
                            }
                            className="flex-1"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#d8e9f6] pt-4 text-xs font-semibold text-[#006ba8]">
                    {card.ctaLabel} →
                  </div>
                </article>
              </EditableBlock>
            ))}
          </div>
        </div>
      );
    }

    if (activeSlideId === "efficiency") {
      return (
        <div
          onClick={() =>
            onSelectTarget({ kind: "slide", slideId: "efficiency" })
          }
          className="water-bg-light-alt p-6 sm:p-9 lg:p-11"
        >
          <EditableBlock
            label="Tiêu đề Hiệu quả vận hành"
            isSelected={selectionMatches(selectedTarget, {
              kind: "eff-header",
            })}
            onSelect={() => onSelectTarget({ kind: "eff-header" })}
            className="max-w-3xl rounded-2xl p-1"
          >
            <EditableText
              label="Nhãn mục"
              value={content.efficiency.eyebrow}
              onSelect={() => onSelectTarget({ kind: "eff-header" })}
              onChange={(v) =>
                onUpdateContent((d) => ({
                  ...d,
                  efficiency: { ...d.efficiency, eyebrow: v },
                }))
              }
              className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase"
            />
            <div className="mt-2">
              <EditableText
                as="h2"
                multiline
                label="Tiêu đề khối"
                value={content.efficiency.headline}
                onSelect={() => onSelectTarget({ kind: "eff-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: { ...d.efficiency, headline: v },
                  }))
                }
                className="text-2xl font-extrabold leading-tight text-[#001c48] sm:text-3xl"
              />
            </div>
            <div className="mt-2.5">
              <EditableText
                as="p"
                multiline
                label="Mô tả khối"
                value={content.efficiency.description}
                onSelect={() => onSelectTarget({ kind: "eff-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: { ...d.efficiency, description: v },
                  }))
                }
                className="text-sm leading-relaxed text-[#3b5272]"
              />
            </div>
          </EditableBlock>

          <div
            className={`mt-7 grid items-center gap-7 ${
              viewport === "mobile"
                ? "grid-cols-1"
                : "grid-cols-1 lg:grid-cols-12"
            }`}
          >
            <div className={viewport === "mobile" ? "" : "lg:col-span-5"}>
              <EditableBlock
                label="Ảnh khoang rửa (nhấp để đổi ảnh)"
                isSelected={selectionMatches(selectedTarget, {
                  kind: "eff-image",
                })}
                onSelect={() => onSelectTarget({ kind: "eff-image" })}
                className="rounded-3xl"
              >
                <div className="water-glass rounded-3xl p-2.5 hover:transform-none">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#dcf4fc]/40">
                    <CmsImage
                      src={content.efficiency.featureImage}
                      alt={content.efficiency.featureImageAlt}
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center gap-2.5 rounded-2xl bg-[#001c48] px-4 py-3 text-white">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0094e8] text-xs font-bold">
                      ✓
                    </span>
                    <EditableText
                      dark
                      label="Chú thích ảnh"
                      value={content.efficiency.featureCaption}
                      onSelect={() => onSelectTarget({ kind: "eff-image" })}
                      onChange={(v) =>
                        onUpdateContent((d) => ({
                          ...d,
                          efficiency: { ...d.efficiency, featureCaption: v },
                        }))
                      }
                      className="flex-1 text-xs font-semibold leading-snug text-white"
                    />
                  </div>
                </div>
              </EditableBlock>
            </div>

            <div className={viewport === "mobile" ? "" : "lg:col-span-7"}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {content.efficiency.pillars.map((pillar, idx) => (
                  <EditableBlock
                    key={pillar.id}
                    label={`Trụ cột ${pillar.number}`}
                    isSelected={selectionMatches(selectedTarget, {
                      kind: "eff-pillar",
                      index: idx,
                    })}
                    onSelect={() =>
                      onSelectTarget({ kind: "eff-pillar", index: idx })
                    }
                    onMoveUp={
                      idx > 0
                        ? () =>
                            onUpdateContent((d) => ({
                              ...d,
                              efficiency: {
                                ...d.efficiency,
                                pillars: moveItem(
                                  d.efficiency.pillars,
                                  idx,
                                  idx - 1
                                ),
                              },
                            }))
                        : undefined
                    }
                    onMoveDown={
                      idx < content.efficiency.pillars.length - 1
                        ? () =>
                            onUpdateContent((d) => ({
                              ...d,
                              efficiency: {
                                ...d.efficiency,
                                pillars: moveItem(
                                  d.efficiency.pillars,
                                  idx,
                                  idx + 1
                                ),
                              },
                            }))
                        : undefined
                    }
                    onDelete={() => {
                      onUpdateContent((d) => ({
                        ...d,
                        efficiency: {
                          ...d.efficiency,
                          pillars: d.efficiency.pillars.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      }));
                      onSelectTarget({ kind: "slide", slideId: "efficiency" });
                    }}
                    disableDelete={content.efficiency.pillars.length <= 1}
                    className="rounded-2xl"
                  >
                    <article className="water-glass rounded-2xl p-4 hover:transform-none sm:p-5">
                      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-[#dcf4fc] px-2 text-xs font-extrabold text-[#006ba8]">
                        {pillar.number}
                      </span>
                      <div className="mt-2.5">
                        <EditableText
                          as="h3"
                          label="Tiêu đề trụ cột"
                          value={pillar.title}
                          onSelect={() =>
                            onSelectTarget({ kind: "eff-pillar", index: idx })
                          }
                          onChange={(v) =>
                            onUpdateContent((d) => ({
                              ...d,
                              efficiency: {
                                ...d.efficiency,
                                pillars: d.efficiency.pillars.map((p, i) =>
                                  i === idx ? { ...p, title: v } : p
                                ),
                              },
                            }))
                          }
                          className="text-base font-bold text-[#001c48]"
                        />
                      </div>
                      <div className="mt-1.5">
                        <EditableText
                          as="p"
                          multiline
                          label="Mô tả trụ cột"
                          value={pillar.description}
                          onSelect={() =>
                            onSelectTarget({ kind: "eff-pillar", index: idx })
                          }
                          onChange={(v) =>
                            onUpdateContent((d) => ({
                              ...d,
                              efficiency: {
                                ...d.efficiency,
                                pillars: d.efficiency.pillars.map((p, i) =>
                                  i === idx ? { ...p, description: v } : p
                                ),
                              },
                            }))
                          }
                          className="text-xs leading-relaxed text-[#3b5272]"
                        />
                      </div>
                    </article>
                  </EditableBlock>
                ))}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx = content.efficiency.pillars.length;
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: {
                      ...d.efficiency,
                      pillars: [
                        ...d.efficiency.pillars,
                        {
                          id: createUid("pillar"),
                          number: String(nextIdx + 1).padStart(2, "0"),
                          title: "Trụ cột mới",
                          description: "Mô tả giá trị vận hành hoặc kinh tế.",
                        },
                      ],
                    },
                  }));
                  onSelectTarget({ kind: "eff-pillar", index: nextIdx });
                }}
                className="mt-3 rounded-full border border-dashed border-[#0094e8]/60 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-[#006ba8] hover:bg-[#dcf4fc]"
              >
                + Thêm trụ cột
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (activeSlideId === "process") {
      return (
        <div
          onClick={() => onSelectTarget({ kind: "slide", slideId: "process" })}
          className="water-bg-light p-6 sm:p-9 lg:p-11"
        >
          <EditableBlock
            label="Tiêu đề Quy trình hợp tác"
            isSelected={selectionMatches(selectedTarget, {
              kind: "proc-header",
            })}
            onSelect={() => onSelectTarget({ kind: "proc-header" })}
            className="max-w-3xl rounded-2xl p-1"
          >
            <EditableText
              label="Nhãn mục"
              value={content.process.eyebrow}
              onSelect={() => onSelectTarget({ kind: "proc-header" })}
              onChange={(v) =>
                onUpdateContent((d) => ({
                  ...d,
                  process: { ...d.process, eyebrow: v },
                }))
              }
              className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase"
            />
            <div className="mt-2">
              <EditableText
                as="h2"
                multiline
                label="Tiêu đề khối"
                value={content.process.headline}
                onSelect={() => onSelectTarget({ kind: "proc-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, headline: v },
                  }))
                }
                className="text-2xl font-extrabold leading-tight text-[#001c48] sm:text-3xl"
              />
            </div>
            <div className="mt-2">
              <EditableText
                as="p"
                multiline
                label="Mô tả khối"
                value={content.process.description}
                onSelect={() => onSelectTarget({ kind: "proc-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, description: v },
                  }))
                }
                className="text-sm leading-relaxed text-[#3b5272]"
              />
            </div>
          </EditableBlock>

          <div
            className={`mt-7 grid gap-6 ${
              viewport === "mobile"
                ? "grid-cols-1"
                : "grid-cols-1 lg:grid-cols-12"
            }`}
          >
            <div
              className={`flex flex-col gap-2.5 ${
                viewport === "mobile" ? "" : "lg:col-span-5"
              }`}
            >
              {content.process.steps.map((s, idx) => {
                const isActive = idx === safeProcIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProcessIdx(idx);
                      onSelectTarget({ kind: "proc-step", index: idx });
                    }}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                      isActive
                        ? "border-[#0094e8] bg-[#dcf4fc]/80 shadow-sm"
                        : "border-white/90 bg-white/75 hover:border-[#7cc8f0]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                        isActive
                          ? "bg-[#001c48] text-white"
                          : "bg-[#f4faff] text-[#006ba8]"
                      }`}
                    >
                      {s.step}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold tracking-wider text-[#006ba8] uppercase">
                        Bước {s.step}
                      </span>
                      <span className="mt-0.5 block text-sm font-bold leading-snug text-[#001c48]">
                        {s.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-[#3b5272]">
                        {s.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx = content.process.steps.length;
                  const num = String(nextIdx + 1).padStart(2, "0");
                  onUpdateContent((d) => ({
                    ...d,
                    process: {
                      ...d.process,
                      steps: [
                        ...d.process.steps,
                        {
                          id: createUid("step"),
                          step: num,
                          title: `Bước hợp tác mới ${num}`,
                          subtitle: "Mô tả ngắn giai đoạn này",
                          description: "Chi tiết công việc phối hợp cùng nhà đầu tư.",
                          deliverables: ["Hạng mục bàn giao 1"],
                          outcome: "Kết quả đạt được sau giai đoạn này.",
                        },
                      ],
                    },
                  }));
                  setActiveProcessIdx(nextIdx);
                  onSelectTarget({ kind: "proc-step", index: nextIdx });
                }}
                className="rounded-xl border border-dashed border-[#0094e8]/60 bg-white/70 py-2 text-xs font-semibold text-[#006ba8] hover:bg-[#dcf4fc]"
              >
                + Thêm bước quy trình
              </button>
            </div>

            {activeStep ? (
              <div className={viewport === "mobile" ? "" : "lg:col-span-7"}>
                <EditableBlock
                  label={`Chi tiết Bước ${activeStep.step}`}
                  isSelected={selectionMatches(selectedTarget, {
                    kind: "proc-step",
                    index: safeProcIdx,
                  })}
                  onSelect={() =>
                    onSelectTarget({ kind: "proc-step", index: safeProcIdx })
                  }
                  onMoveUp={
                    safeProcIdx > 0
                      ? () => {
                          onUpdateContent((d) => ({
                            ...d,
                            process: {
                              ...d.process,
                              steps: moveItem(
                                d.process.steps,
                                safeProcIdx,
                                safeProcIdx - 1
                              ),
                            },
                          }));
                          setActiveProcessIdx(safeProcIdx - 1);
                          onSelectTarget({
                            kind: "proc-step",
                            index: safeProcIdx - 1,
                          });
                        }
                      : undefined
                  }
                  onMoveDown={
                    safeProcIdx < content.process.steps.length - 1
                      ? () => {
                          onUpdateContent((d) => ({
                            ...d,
                            process: {
                              ...d.process,
                              steps: moveItem(
                                d.process.steps,
                                safeProcIdx,
                                safeProcIdx + 1
                              ),
                            },
                          }));
                          setActiveProcessIdx(safeProcIdx + 1);
                          onSelectTarget({
                            kind: "proc-step",
                            index: safeProcIdx + 1,
                          });
                        }
                      : undefined
                  }
                  onDelete={() => {
                    onUpdateContent((d) => ({
                      ...d,
                      process: {
                        ...d.process,
                        steps: d.process.steps.filter(
                          (_, i) => i !== safeProcIdx
                        ),
                      },
                    }));
                    setActiveProcessIdx(Math.max(0, safeProcIdx - 1));
                    onSelectTarget({ kind: "slide", slideId: "process" });
                  }}
                  disableDelete={content.process.steps.length <= 1}
                  className="rounded-3xl"
                >
                  <div className="water-glass rounded-3xl p-6 hover:transform-none">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#001c48] px-3 py-1 text-[11px] font-bold text-white uppercase">
                        Bước {activeStep.step} /{" "}
                        {String(content.process.steps.length).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-[#3b5272]">
                        {content.process.panelSubtitle}
                      </span>
                    </div>

                    <div className="mt-4">
                      <EditableText
                        as="h3"
                        multiline
                        label="Tiêu đề bước"
                        value={activeStep.title}
                        onSelect={() =>
                          onSelectTarget({
                            kind: "proc-step",
                            index: safeProcIdx,
                          })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            process: {
                              ...d.process,
                              steps: d.process.steps.map((st, i) =>
                                i === safeProcIdx ? { ...st, title: v } : st
                              ),
                            },
                          }))
                        }
                        className="text-xl font-extrabold text-[#001c48]"
                      />
                    </div>

                    <div className="mt-2.5">
                      <EditableText
                        as="p"
                        multiline
                        label="Mô tả bước"
                        value={activeStep.description}
                        onSelect={() =>
                          onSelectTarget({
                            kind: "proc-step",
                            index: safeProcIdx,
                          })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            process: {
                              ...d.process,
                              steps: d.process.steps.map((st, i) =>
                                i === safeProcIdx
                                  ? { ...st, description: v }
                                  : st
                              ),
                            },
                          }))
                        }
                        className="text-sm leading-relaxed text-[#3b5272]"
                      />
                    </div>

                    <div className="mt-4 space-y-2">
                      <p className="text-[11px] font-bold tracking-wider text-[#006ba8] uppercase">
                        Hạng mục chính
                      </p>
                      {activeStep.deliverables.map((del, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-start gap-2 rounded-xl border border-white/85 bg-white/80 p-2.5 text-xs text-[#001c48]"
                        >
                          <span className="text-[#0094e8]">✓</span>
                          <EditableText
                            label={`Hạng mục #${dIdx + 1}`}
                            value={del}
                            onSelect={() =>
                              onSelectTarget({
                                kind: "proc-step",
                                index: safeProcIdx,
                              })
                            }
                            onChange={(v) =>
                              onUpdateContent((d) => ({
                                ...d,
                                process: {
                                  ...d.process,
                                  steps: d.process.steps.map((st, i) =>
                                    i === safeProcIdx
                                      ? {
                                          ...st,
                                          deliverables: st.deliverables.map(
                                            (x, j) => (j === dIdx ? v : x)
                                          ),
                                        }
                                      : st
                                  ),
                                },
                              }))
                            }
                            className="flex-1"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#7cc8f0]/60 bg-white/90 px-4 py-3">
                      <p className="text-[10px] font-bold tracking-wider text-[#006ba8] uppercase">
                        Kết quả đầu ra
                      </p>
                      <EditableText
                        multiline
                        label="Kết quả đầu ra"
                        value={activeStep.outcome}
                        onSelect={() =>
                          onSelectTarget({
                            kind: "proc-step",
                            index: safeProcIdx,
                          })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            process: {
                              ...d.process,
                              steps: d.process.steps.map((st, i) =>
                                i === safeProcIdx ? { ...st, outcome: v } : st
                              ),
                            },
                          }))
                        }
                        className="mt-0.5 text-xs font-medium text-[#001c48]"
                      />
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTarget({ kind: "proc-cta" });
                        }}
                        className="inline-flex h-9 items-center rounded-full bg-[#0094e8] px-5 text-xs font-semibold text-white hover:bg-[#006ba8]"
                      >
                        {content.process.ctaLabel} →
                      </button>
                    </div>
                  </div>
                </EditableBlock>
              </div>
            ) : null}
          </div>
        </div>
      );
    }

    if (activeSlideId === "insights") {
      return (
        <div
          onClick={() => onSelectTarget({ kind: "slide", slideId: "insights" })}
          className="water-bg-light-alt p-6 sm:p-9 lg:p-11"
        >
          <EditableBlock
            label="Tiêu đề Góc kinh doanh"
            isSelected={selectionMatches(selectedTarget, {
              kind: "ins-header",
            })}
            onSelect={() => onSelectTarget({ kind: "ins-header" })}
            className="max-w-3xl rounded-2xl p-1"
          >
            <EditableText
              label="Nhãn mục"
              value={content.insights.eyebrow}
              onSelect={() => onSelectTarget({ kind: "ins-header" })}
              onChange={(v) =>
                onUpdateContent((d) => ({
                  ...d,
                  insights: { ...d.insights, eyebrow: v },
                }))
              }
              className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase"
            />
            <div className="mt-2">
              <EditableText
                as="h2"
                multiline
                label="Tiêu đề khối"
                value={content.insights.headline}
                onSelect={() => onSelectTarget({ kind: "ins-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: { ...d.insights, headline: v },
                  }))
                }
                className="text-2xl font-extrabold leading-tight text-[#001c48] sm:text-3xl"
              />
            </div>
            <div className="mt-2">
              <EditableText
                as="p"
                multiline
                label="Mô tả khối"
                value={content.insights.description}
                onSelect={() => onSelectTarget({ kind: "ins-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: { ...d.insights, description: v },
                  }))
                }
                className="text-sm leading-relaxed text-[#3b5272]"
              />
            </div>
          </EditableBlock>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <EditableBlock
              label="Chủ đề lọc"
              isSelected={selectionMatches(selectedTarget, {
                kind: "ins-categories",
              })}
              onSelect={() => onSelectTarget({ kind: "ins-categories" })}
              className="inline-flex flex-wrap gap-2 rounded-full p-1"
            >
              {insightCats.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveInsightCat(cat);
                    onSelectTarget({ kind: "ins-categories" });
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                    cat === effectiveInsightCat
                      ? "border-[#001c48] bg-[#001c48] text-white"
                      : "border-white/80 bg-white/80 text-[#3b5272]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </EditableBlock>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                const nextIdx = content.insights.articles.length;
                onUpdateContent((d) => ({
                  ...d,
                  insights: {
                    ...d.insights,
                    articles: [
                      ...d.insights.articles,
                      {
                        id: createUid("article"),
                        category: d.insights.categories[0] ?? "Vận hành",
                        title: "Tiêu đề bài viết mới về kinh doanh & vận hành",
                        readTime: "4 phút đọc",
                        excerpt: "Tóm tắt ngắn gọn nội dung bài viết hiển thị trên thẻ.",
                        summaryParagraphs: [
                          "Nội dung tóm tắt chi tiết hiển thị khi người đọc bấm vào thẻ bài viết.",
                        ],
                        keyPoints: ["Điểm rút ra quan trọng 1"],
                      },
                    ],
                  },
                }));
                setActiveInsightCat("Tất cả");
                onSelectTarget({ kind: "ins-article", index: nextIdx });
              }}
              className="rounded-full bg-[#001c48] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0094e8]"
            >
              + Thêm bài viết
            </button>
          </div>

          <div
            className={`mt-6 grid gap-5 ${
              viewport === "mobile"
                ? "grid-cols-1"
                : "grid-cols-1 md:grid-cols-3"
            }`}
          >
            {visibleArticles.map(({ article, idx }) => (
              <EditableBlock
                key={article.id}
                label={`Bài viết #${idx + 1}`}
                isSelected={selectionMatches(selectedTarget, {
                  kind: "ins-article",
                  index: idx,
                })}
                onSelect={() =>
                  onSelectTarget({ kind: "ins-article", index: idx })
                }
                onDuplicate={() => {
                  const clone = { ...article, id: createUid("article") };
                  onUpdateContent((d) => {
                    const next = [...d.insights.articles];
                    next.splice(idx + 1, 0, clone);
                    return {
                      ...d,
                      insights: { ...d.insights, articles: next },
                    };
                  });
                  onSelectTarget({ kind: "ins-article", index: idx + 1 });
                }}
                onDelete={() => {
                  onUpdateContent((d) => ({
                    ...d,
                    insights: {
                      ...d.insights,
                      articles: d.insights.articles.filter((_, i) => i !== idx),
                    },
                  }));
                  onSelectTarget({ kind: "slide", slideId: "insights" });
                }}
                className="rounded-3xl"
              >
                <article className="water-glass flex h-full flex-col justify-between rounded-3xl p-5 hover:transform-none">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#dcf4fc] px-2.5 py-0.5 text-[11px] font-semibold text-[#006ba8]">
                        {article.category}
                      </span>
                      <span className="text-[11px] text-[#3b5272]">
                        {article.readTime}
                      </span>
                    </div>
                    <div className="mt-3">
                      <EditableText
                        as="h3"
                        multiline
                        label="Tiêu đề bài viết"
                        value={article.title}
                        onSelect={() =>
                          onSelectTarget({ kind: "ins-article", index: idx })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            insights: {
                              ...d.insights,
                              articles: d.insights.articles.map((a, i) =>
                                i === idx ? { ...a, title: v } : a
                              ),
                            },
                          }))
                        }
                        className="text-base font-bold leading-snug text-[#001c48]"
                      />
                    </div>
                    <div className="mt-2.5">
                      <EditableText
                        as="p"
                        multiline
                        label="Mô tả ngắn"
                        value={article.excerpt}
                        onSelect={() =>
                          onSelectTarget({ kind: "ins-article", index: idx })
                        }
                        onChange={(v) =>
                          onUpdateContent((d) => ({
                            ...d,
                            insights: {
                              ...d.insights,
                              articles: d.insights.articles.map((a, i) =>
                                i === idx ? { ...a, excerpt: v } : a
                              ),
                            },
                          }))
                        }
                        className="text-xs leading-relaxed text-[#3b5272]"
                      />
                    </div>
                  </div>
                  <div className="mt-4 border-t border-[#d8e9f6] pt-3 text-[11px] font-semibold text-[#006ba8]">
                    Đọc &amp; sửa nội dung chi tiết →
                  </div>
                </article>
              </EditableBlock>
            ))}
          </div>
        </div>
      );
    }

    // Slide 07: Contact & Brand
    return (
      <div
        onClick={() =>
          onSelectTarget({ kind: "slide", slideId: "contact-brand" })
        }
        className="water-bg-dark p-6 text-white sm:p-9 lg:p-11"
      >
        <div
          className={`grid items-start gap-7 ${
            viewport === "mobile"
              ? "grid-cols-1"
              : "grid-cols-1 lg:grid-cols-12"
          }`}
        >
          <div className={`space-y-4 ${viewport === "mobile" ? "" : "lg:col-span-6"}`}>
            <EditableBlock
              dark
              label="Tiêu đề khối Liên hệ"
              isSelected={selectionMatches(selectedTarget, {
                kind: "contact-header",
              })}
              onSelect={() => onSelectTarget({ kind: "contact-header" })}
              className="rounded-2xl p-1"
            >
              <EditableText
                dark
                label="Nhãn mục"
                value={content.contact.eyebrow}
                onSelect={() => onSelectTarget({ kind: "contact-header" })}
                onChange={(v) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: { ...d.contact, eyebrow: v },
                  }))
                }
                className="text-xs font-bold tracking-[0.18em] text-[#7cc8f0] uppercase"
              />
              <div className="mt-2">
                <EditableText
                  as="h2"
                  dark
                  multiline
                  label="Tiêu đề liên hệ"
                  value={content.contact.headline}
                  onSelect={() => onSelectTarget({ kind: "contact-header" })}
                  onChange={(v) =>
                    onUpdateContent((d) => ({
                      ...d,
                      contact: { ...d.contact, headline: v },
                    }))
                  }
                  className="text-2xl font-extrabold leading-tight text-white sm:text-3xl"
                />
              </div>
              <div className="mt-2">
                <EditableText
                  as="p"
                  dark
                  multiline
                  label="Mô tả liên hệ"
                  value={content.contact.description}
                  onSelect={() => onSelectTarget({ kind: "contact-header" })}
                  onChange={(v) =>
                    onUpdateContent((d) => ({
                      ...d,
                      contact: { ...d.contact, description: v },
                    }))
                  }
                  className="text-sm leading-relaxed text-white/85"
                />
              </div>
            </EditableBlock>

            <EditableBlock
              dark
              label="Kênh Hotline / Zalo / Email / Bản đồ"
              isSelected={selectionMatches(selectedTarget, {
                kind: "contact-channels",
              })}
              onSelect={() => onSelectTarget({ kind: "contact-channels" })}
              className="space-y-2.5 rounded-2xl p-1"
            >
              <div className="water-glass-dark flex items-center justify-between rounded-2xl p-3.5 hover:transform-none">
                <div>
                  <p className="text-[11px] text-[#dcf4fc]/80">Hotline / Zalo</p>
                  <p className="text-sm font-bold">
                    {content.brand.contact.hotlineDisplay}
                  </p>
                </div>
                <span className="text-[#7cc8f0]">↗</span>
              </div>
              <div className="water-glass-dark flex items-center justify-between rounded-2xl p-3.5 hover:transform-none">
                <div>
                  <p className="text-[11px] text-[#dcf4fc]/80">Email</p>
                  <p className="text-sm font-bold">
                    {content.brand.contact.email}
                  </p>
                </div>
                <span className="text-[#7cc8f0]">↗</span>
              </div>
              <div className="water-glass-dark flex items-center justify-between rounded-2xl p-3.5 hover:transform-none">
                <div>
                  <p className="text-[11px] text-[#dcf4fc]/80">Zalo / Maps</p>
                  <p className="text-xs font-semibold text-white/90">
                    {contactLinks.zaloHref}
                  </p>
                </div>
                <span className="text-[#7cc8f0]">↗</span>
              </div>
            </EditableBlock>
          </div>

          <div className={viewport === "mobile" ? "" : "lg:col-span-6"}>
            <EditableBlock
              dark
              label="Biểu mẫu đăng ký tư vấn"
              isSelected={selectionMatches(selectedTarget, {
                kind: "contact-form",
              })}
              onSelect={() => onSelectTarget({ kind: "contact-form" })}
              className="rounded-3xl"
            >
              <div className="rounded-3xl bg-white/95 p-6 text-[#001c48] shadow-xl">
                <EditableText
                  as="h3"
                  label="Tiêu đề biểu mẫu"
                  value={content.contact.formTitle}
                  onSelect={() => onSelectTarget({ kind: "contact-form" })}
                  onChange={(v) =>
                    onUpdateContent((d) => ({
                      ...d,
                      contact: { ...d.contact, formTitle: v },
                    }))
                  }
                  className="text-xl font-extrabold text-[#001c48]"
                />
                <div className="mt-1">
                  <EditableText
                    as="p"
                    multiline
                    label="Mô tả biểu mẫu"
                    value={content.contact.formDescription}
                    onSelect={() => onSelectTarget({ kind: "contact-form" })}
                    onChange={(v) =>
                      onUpdateContent((d) => ({
                        ...d,
                        contact: { ...d.contact, formDescription: v },
                      }))
                    }
                    className="text-xs text-[#3b5272]"
                  />
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="h-9 rounded-xl border border-[#d8e9f6] bg-[#f4faff] px-3 text-[11px] leading-9 text-slate-400">
                      Họ và tên *
                    </div>
                    <div className="h-9 rounded-xl border border-[#d8e9f6] bg-[#f4faff] px-3 text-[11px] leading-9 text-slate-400">
                      SĐT / Zalo *
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {content.contact.interestOptions.map((opt, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-[#dcf4fc] px-2.5 py-1 text-[10px] font-semibold text-[#006ba8]"
                      >
                        {opt}
                      </span>
                    ))}
                  </div>
                  <div className="flex h-10 items-center justify-center rounded-full bg-[#0094e8] text-xs font-semibold text-white">
                    Gửi yêu cầu tư vấn
                  </div>
                </div>
              </div>
            </EditableBlock>
          </div>
        </div>

        {/* Brand / Header / Footer quick strip */}
        <div className="mt-7 border-t border-white/15 pt-5">
          <p className="mb-3 text-[10px] font-bold tracking-[0.18em] text-[#7cc8f0] uppercase">
            Cấu hình dùng chung toàn trang (Header &amp; Footer) — nhấp để chỉnh
            sửa
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTarget({ kind: "brand-identity" });
              }}
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                selectionMatches(selectedTarget, { kind: "brand-identity" })
                  ? "border-[#7cc8f0] bg-white/20 ring-2 ring-[#0094e8]"
                  : "border-white/20 bg-white/10 hover:bg-white/15"
              }`}
            >
              <p className="text-[10px] font-bold text-[#7cc8f0] uppercase">
                Logo &amp; Pháp lý
              </p>
              <p className="mt-1 truncate text-xs font-bold text-white">
                {content.brand.legalName}
              </p>
              <p className="truncate text-[11px] text-white/70">
                MST {content.brand.taxId}
              </p>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTarget({ kind: "brand-nav" });
              }}
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                selectionMatches(selectedTarget, { kind: "brand-nav" })
                  ? "border-[#7cc8f0] bg-white/20 ring-2 ring-[#0094e8]"
                  : "border-white/20 bg-white/10 hover:bg-white/15"
              }`}
            >
              <p className="text-[10px] font-bold text-[#7cc8f0] uppercase">
                Menu Header
              </p>
              <p className="mt-1 text-xs font-bold text-white">
                {content.brand.navLinks.length} liên kết điều hướng
              </p>
              <p className="truncate text-[11px] text-white/70">
                {content.brand.navLinks.map((n) => n.label).join(" · ")}
              </p>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTarget({ kind: "brand-footer-ecosystem" });
              }}
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                selectionMatches(selectedTarget, {
                  kind: "brand-footer-ecosystem",
                })
                  ? "border-[#7cc8f0] bg-white/20 ring-2 ring-[#0094e8]"
                  : "border-white/20 bg-white/10 hover:bg-white/15"
              }`}
            >
              <p className="text-[10px] font-bold text-[#7cc8f0] uppercase">
                Hệ sinh thái Footer
              </p>
              <p className="mt-1 text-xs font-bold text-white">
                {content.brand.ecosystemFooterItems.length} mục nổi bật
              </p>
              <p className="truncate text-[11px] text-white/70">
                {content.brand.ecosystemFooterItems
                  .map((i) => i.name)
                  .join(", ")}
              </p>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTarget({ kind: "brand-socials" });
              }}
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                selectionMatches(selectedTarget, { kind: "brand-socials" })
                  ? "border-[#7cc8f0] bg-white/20 ring-2 ring-[#0094e8]"
                  : "border-white/20 bg-white/10 hover:bg-white/15"
              }`}
            >
              <p className="text-[10px] font-bold text-[#7cc8f0] uppercase">
                Mạng xã hội
              </p>
              <p className="mt-1 text-xs font-bold text-white">
                {content.brand.socials.length} kênh kết nối
              </p>
              <p className="truncate text-[11px] text-white/70">
                {content.brand.socials.map((s) => s.label).join(" · ")}
              </p>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTarget({ kind: "site-seo" });
              }}
              className={`rounded-2xl border p-3.5 text-left transition-all sm:col-span-2 lg:col-span-4 ${
                selectionMatches(selectedTarget, { kind: "site-seo" })
                  ? "border-[#7cc8f0] bg-white/20 ring-2 ring-[#0094e8]"
                  : "border-white/20 bg-white/10 hover:bg-white/15"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[10px] font-bold text-[#7cc8f0] uppercase">
                  Tiêu đề trang (Tab trình duyệt) &amp; Favicon
                </p>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-[#dcf4fc]">
                  Nhấp để sửa
                </span>
              </div>
              <div className="mt-2 inline-flex max-w-full items-center gap-2 rounded-t-xl border border-white/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#001c48] shadow-sm">
                <span className="relative h-4 w-4 shrink-0 overflow-hidden rounded-xs bg-slate-100">
                  {content.seo.faviconUrl || content.brand.logoUrl ? (
                    <CmsImage
                      src={content.seo.faviconUrl || content.brand.logoUrl}
                      alt="Favicon"
                      fill
                      sizes="16px"
                      className="object-contain"
                    />
                  ) : null}
                </span>
                <span className="truncate">{content.seo.pageTitle}</span>
              </div>
              <p className="mt-1.5 line-clamp-1 text-[11px] text-white/75">
                {content.seo.metaDescription}
              </p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col bg-[#eef3f8]">
      {/* Canvas sub-toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce7f2] bg-[#f7fafd] px-4 py-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex h-5 items-center rounded bg-[#001c48] px-1.5 text-[10px] font-bold text-white">
            {activeSlide.number}
          </span>
          <span className="truncate font-bold text-[#001c48]">
            {activeSlide.title}
          </span>
          {isSectionHidden ? (
            <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
              Khối đang ẩn
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#dce7f2] bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                viewport === "desktop"
                  ? "bg-[#001c48] text-white"
                  : "text-[#3b5272] hover:bg-[#f4faff]"
              }`}
            >
              Máy tính
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                viewport === "mobile"
                  ? "bg-[#001c48] text-white"
                  : "text-[#3b5272] hover:bg-[#f4faff]"
              }`}
            >
              Điện thoại
            </button>
          </div>

          <div className="hidden items-center rounded-lg border border-[#dce7f2] bg-white p-0.5 sm:inline-flex">
            {(["fit", "85", "100"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setZoom(level)}
                className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                  zoom === level
                    ? "bg-[#dcf4fc] text-[#006ba8]"
                    : "text-[#3b5272] hover:bg-[#f4faff]"
                }`}
              >
                {level === "fit" ? "Vừa khung" : `${level}%`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Centered Presentation Stage */}
      <div
        onClick={() =>
          onSelectTarget({ kind: "slide", slideId: activeSlideId })
        }
        className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8"
      >
        <div
          className={`mx-auto w-full transition-all duration-200 ${containerWidthClass} ${zoomClass}`}
        >
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_64px_rgba(0,28,72,0.12)] ring-1 ring-slate-200/90">
            {renderSlideContent()}
          </div>
        </div>
      </div>

      {/* Bottom presentation nav bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dce7f2] bg-white px-4 py-2.5 text-xs">
        <button
          type="button"
          disabled={slideIndex <= 0}
          onClick={() =>
            slideIndex > 0 &&
            onNavigateSlide(SLIDE_DEFINITIONS[slideIndex - 1].id)
          }
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#dce7f2] bg-white px-3 font-semibold text-[#001c48] hover:bg-[#f4faff] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← Slide trước
        </button>

        <div className="flex items-center gap-2 text-center text-[11px] text-[#3b5272]">
          <span className="font-bold text-[#001c48]">
            Slide {slideIndex + 1} / {SLIDE_DEFINITIONS.length}
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">
            Nhấp trực tiếp vào chữ trên slide để sửa · Ctrl+S để lưu
          </span>
        </div>

        <button
          type="button"
          disabled={slideIndex >= SLIDE_DEFINITIONS.length - 1}
          onClick={() =>
            slideIndex < SLIDE_DEFINITIONS.length - 1 &&
            onNavigateSlide(SLIDE_DEFINITIONS[slideIndex + 1].id)
          }
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#001c48] px-3 font-semibold text-white hover:bg-[#0094e8] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Slide tiếp →
        </button>
      </div>
    </div>
  );
}
