"use client";

import CmsImage from "@/components/CmsImage";
import type { EcosystemIcon, SectionId, SiteContent } from "@/lib/content-schema";
import ImagePickerControl from "./ImagePickerControl";
import {
  createUid,
  getSelectionLabel,
  SLIDE_DEFINITIONS,
  type SelectionTarget,
  type SlideId,
} from "./types";

interface PropertyInspectorProps {
  content: SiteContent;
  activeSlideId: SlideId;
  selectedTarget: SelectionTarget;
  onSelectTarget: (target: SelectionTarget) => void;
  onUpdateContent: (updater: (draft: SiteContent) => SiteContent) => void;
  onToggleSectionVisibility: (sectionId: SectionId) => void;
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-[11px] font-semibold text-[#001c48]">
        {label}
      </label>
      {children}
      {hint ? <p className="text-[10px] text-[#3b5272]">{hint}</p> : null}
    </div>
  );
}

const INPUT_CLASS =
  "h-9 w-full rounded-lg border border-[#dce7f2] bg-white px-2.5 text-xs text-[#001c48] placeholder:text-slate-400 focus:border-[#0094e8] focus:outline-none";

const TEXTAREA_CLASS =
  "w-full rounded-lg border border-[#dce7f2] bg-white px-2.5 py-2 text-xs leading-relaxed text-[#001c48] placeholder:text-slate-400 focus:border-[#0094e8] focus:outline-none";

function StringListEditor({
  label,
  items,
  placeholder,
  addLabel,
  onChange,
  minItems = 0,
}: {
  label: string;
  items: string[];
  placeholder?: string;
  addLabel: string;
  onChange: (next: string[]) => void;
  minItems?: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[#001c48]">
          {label} ({items.length})
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="text-[11px] font-semibold text-[#006ba8] hover:text-[#001c48]"
        >
          + {addLabel}
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-1.5">
            <input
              type="text"
              value={item}
              placeholder={placeholder}
              onChange={(e) =>
                onChange(items.map((x, i) => (i === idx ? e.target.value : x)))
              }
              className={INPUT_CLASS}
            />
            <button
              type="button"
              disabled={items.length <= minItems}
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              title="Xóa dòng"
              className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-lg border border-[#dce7f2] text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-35"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const ICON_OPTIONS: { value: EcosystemIcon; label: string }[] = [
  { value: "laundry", label: "Máy giặt" },
  { value: "droplet", label: "Giọt dung dịch" },
  { value: "sparkles", label: "Sạch bóng" },
  { value: "shield", label: "Bảo vệ" },
];

export default function PropertyInspector({
  content,
  activeSlideId,
  selectedTarget,
  onSelectTarget,
  onUpdateContent,
  onToggleSectionVisibility,
}: PropertyInspectorProps) {
  const activeSlide =
    SLIDE_DEFINITIONS.find((s) => s.id === activeSlideId) ??
    SLIDE_DEFINITIONS[0];
  const isSectionHidden = content.layout.hiddenSections.includes(
    activeSlide.sectionId
  );

  function renderSlideOverview(slideId: SlideId) {
    const shortcuts: { label: string; target: SelectionTarget }[] =
      slideId === "hero"
        ? [
            { label: "Nhãn thương hiệu", target: { kind: "hero-badge" } },
            { label: "Tiêu đề chính (H1)", target: { kind: "hero-headline" } },
            { label: "Mô tả ngắn", target: { kind: "hero-subheadline" } },
            { label: "Nút hành động chính", target: { kind: "hero-primary-cta" } },
            { label: "Nút hành động phụ", target: { kind: "hero-secondary-cta" } },
            { label: "Ảnh bìa Hero", target: { kind: "hero-image" } },
            { label: "Thẻ mô hình chủ lực", target: { kind: "hero-feature-card" } },
          ]
        : slideId === "ecosystem-main"
          ? [
              { label: "Tiêu đề khối Hệ sinh thái", target: { kind: "eco-header" } },
              { label: "Tiêu đề thẻ Rửa xe 24h", target: { kind: "eco-main-header" } },
              { label: "Nút liên kết Rửa xe 24h", target: { kind: "eco-main-cta" } },
              ...content.ecosystem.mainCard.tabs.map((t, i) => ({
                label: `Tab: ${t.label}`,
                target: { kind: "eco-main-tab" as const, index: i },
              })),
            ]
          : slideId === "ecosystem-cards"
            ? content.ecosystem.secondaryCards.map((c, i) => ({
                label: `${c.badge}: ${c.title}`,
                target: { kind: "eco-card" as const, index: i },
              }))
            : slideId === "efficiency"
              ? [
                  { label: "Tiêu đề Hiệu quả vận hành", target: { kind: "eff-header" } },
                  { label: "Ảnh khoang rửa tiêu chuẩn", target: { kind: "eff-image" } },
                  ...content.efficiency.pillars.map((p, i) => ({
                    label: `Trụ cột ${p.number}: ${p.title}`,
                    target: { kind: "eff-pillar" as const, index: i },
                  })),
                ]
              : slideId === "process"
                ? [
                    { label: "Tiêu đề Quy trình", target: { kind: "proc-header" } },
                    { label: "Nút & nhãn phụ", target: { kind: "proc-cta" } },
                    ...content.process.steps.map((s, i) => ({
                      label: `Bước ${s.step}: ${s.title}`,
                      target: { kind: "proc-step" as const, index: i },
                    })),
                  ]
                : slideId === "insights"
                  ? [
                      { label: "Tiêu đề Góc kinh doanh", target: { kind: "ins-header" } },
                      { label: "Danh mục chủ đề lọc", target: { kind: "ins-categories" } },
                      ...content.insights.articles.map((a, i) => ({
                        label: `Bài #${i + 1}: ${a.title.slice(0, 32)}...`,
                        target: { kind: "ins-article" as const, index: i },
                      })),
                    ]
                  : [
                      { label: "Tiêu đề trang & Favicon", target: { kind: "site-seo" } },
                      { label: "Tiêu đề khối Liên hệ", target: { kind: "contact-header" } },
                      { label: "Hotline / Zalo / Email / Maps", target: { kind: "contact-channels" } },
                      { label: "Biểu mẫu đăng ký tư vấn", target: { kind: "contact-form" } },
                      { label: "Logo, pháp lý & slogan", target: { kind: "brand-identity" } },
                      { label: "Menu điều hướng Header", target: { kind: "brand-nav" } },
                      { label: "Hệ sinh thái Footer", target: { kind: "brand-footer-ecosystem" } },
                      { label: "Mạng xã hội", target: { kind: "brand-socials" } },
                    ];

    return (
      <div className="space-y-5">
        <div className="rounded-xl border border-[#dce7f2] bg-[#f4faff] p-3.5">
          <p className="text-xs font-bold text-[#001c48]">{activeSlide.title}</p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#3b5272]">
            {activeSlide.description}
          </p>

          <label className="mt-3 flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#d8e9f6] bg-white px-3 py-2">
            <span className="text-xs font-semibold text-[#001c48]">
              Hiển thị trên trang chủ
            </span>
            <input
              type="checkbox"
              checked={!isSectionHidden}
              onChange={() => onToggleSectionVisibility(activeSlide.sectionId)}
              className="h-4 w-4 accent-[#0094e8]"
            />
          </label>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-bold tracking-wider text-[#3b5272] uppercase">
            Thành phần trên slide
          </p>
          <div className="space-y-1.5">
            {shortcuts.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectTarget(item.target)}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#dce7f2] bg-white px-3 py-2.5 text-left text-xs font-medium text-[#001c48] transition-colors hover:border-[#0094e8] hover:bg-[#f4faff]"
              >
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 text-[#0094e8]">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function renderInspectorBody() {
    switch (selectedTarget.kind) {
      case "slide":
        return renderSlideOverview(selectedTarget.slideId);

      case "hero-badge":
        return (
          <Field label="Nhãn trên tiêu đề chính">
            <input
              type="text"
              value={content.hero.badge}
              onChange={(e) =>
                onUpdateContent((d) => ({
                  ...d,
                  hero: { ...d.hero, badge: e.target.value },
                }))
              }
              className={INPUT_CLASS}
            />
          </Field>
        );

      case "hero-headline":
        return (
          <Field label="Tiêu đề chính (H1)" hint="Nên ngắn gọn 10–16 từ để nổi bật trên slide bìa.">
            <textarea
              rows={4}
              value={content.hero.headline}
              onChange={(e) =>
                onUpdateContent((d) => ({
                  ...d,
                  hero: { ...d.hero, headline: e.target.value },
                }))
              }
              className={TEXTAREA_CLASS}
            />
          </Field>
        );

      case "hero-subheadline":
        return (
          <Field label="Đoạn mô tả Hero">
            <textarea
              rows={5}
              value={content.hero.subheadline}
              onChange={(e) =>
                onUpdateContent((d) => ({
                  ...d,
                  hero: { ...d.hero, subheadline: e.target.value },
                }))
              }
              className={TEXTAREA_CLASS}
            />
          </Field>
        );

      case "hero-primary-cta":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn nút chính">
              <input
                type="text"
                value={content.hero.primaryCta.label}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      primaryCta: {
                        ...d.hero.primaryCta,
                        label: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Đường dẫn đích (URL hoặc #anchor)">
              <input
                type="text"
                value={content.hero.primaryCta.href}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      primaryCta: {
                        ...d.hero.primaryCta,
                        href: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <label className="flex items-center gap-2 text-xs font-medium text-[#001c48]">
              <input
                type="checkbox"
                checked={content.hero.primaryCta.external}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      primaryCta: {
                        ...d.hero.primaryCta,
                        external: e.target.checked,
                      },
                    },
                  }))
                }
                className="h-4 w-4 accent-[#0094e8]"
              />
              Mở trong tab mới
            </label>
          </div>
        );

      case "hero-secondary-cta":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn nút phụ">
              <input
                type="text"
                value={content.hero.secondaryCta.label}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      secondaryCta: {
                        ...d.hero.secondaryCta,
                        label: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Đường dẫn đích">
              <input
                type="text"
                value={content.hero.secondaryCta.href}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      secondaryCta: {
                        ...d.hero.secondaryCta,
                        href: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <label className="flex items-center gap-2 text-xs font-medium text-[#001c48]">
              <input
                type="checkbox"
                checked={content.hero.secondaryCta.external}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      secondaryCta: {
                        ...d.hero.secondaryCta,
                        external: e.target.checked,
                      },
                    },
                  }))
                }
                className="h-4 w-4 accent-[#0094e8]"
              />
              Mở trong tab mới
            </label>
          </div>
        );

      case "hero-metric": {
        const metric = content.hero.metrics[selectedTarget.index];
        if (!metric) return renderSlideOverview("hero");
        return (
          <div className="space-y-3.5">
            <Field label="Giá trị nổi bật">
              <input
                type="text"
                value={metric.value}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      metrics: d.hero.metrics.map((m, i) =>
                        i === selectedTarget.index
                          ? { ...m, value: e.target.value }
                          : m
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Nhãn mô tả">
              <input
                type="text"
                value={metric.label}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: {
                      ...d.hero,
                      metrics: d.hero.metrics.map((m, i) =>
                        i === selectedTarget.index
                          ? { ...m, label: e.target.value }
                          : m
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );
      }

      case "hero-image":
        return (
          <ImagePickerControl
            label="Ảnh bìa Hero"
            imageUrl={content.hero.heroImage}
            altText={content.hero.heroImageAlt}
            onImageUrlChange={(url) =>
              onUpdateContent((d) => ({
                ...d,
                hero: { ...d.hero, heroImage: url },
              }))
            }
            onAltTextChange={(alt) =>
              onUpdateContent((d) => ({
                ...d,
                hero: { ...d.hero, heroImageAlt: alt },
              }))
            }
          />
        );

      case "hero-feature-card":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn nhỏ">
              <input
                type="text"
                value={content.hero.featureCardEyebrow}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: { ...d.hero, featureCardEyebrow: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề thẻ">
              <input
                type="text"
                value={content.hero.featureCardTitle}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: { ...d.hero, featureCardTitle: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Nhãn nút">
              <input
                type="text"
                value={content.hero.featureCardCtaLabel}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: { ...d.hero, featureCardCtaLabel: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Đường dẫn nút">
              <input
                type="text"
                value={content.hero.featureCardCtaHref}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    hero: { ...d.hero, featureCardCtaHref: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "eco-header":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn mục">
              <input
                type="text"
                value={content.ecosystem.eyebrow}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: { ...d.ecosystem, eyebrow: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề khối">
              <textarea
                rows={3}
                value={content.ecosystem.headline}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: { ...d.ecosystem, headline: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Mô tả khối">
              <textarea
                rows={4}
                value={content.ecosystem.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: { ...d.ecosystem, description: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );

      case "eco-main-header":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn chính">
              <input
                type="text"
                value={content.ecosystem.mainCard.badgePrimary}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        badgePrimary: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Nhãn phụ">
              <input
                type="text"
                value={content.ecosystem.mainCard.badgeSecondary}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        badgeSecondary: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề thẻ Rửa xe 24h">
              <textarea
                rows={3}
                value={content.ecosystem.mainCard.title}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        title: e.target.value,
                      },
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );

      case "eco-main-cta":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn nút">
              <input
                type="text"
                value={content.ecosystem.mainCard.ctaLabel}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        ctaLabel: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Đường dẫn đích (URL)">
              <input
                type="text"
                value={content.ecosystem.mainCard.ctaUrl}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        ctaUrl: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Chú thích cạnh nút">
              <input
                type="text"
                value={content.ecosystem.mainCard.ctaNote}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        ctaNote: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "eco-main-tab": {
        const tab = content.ecosystem.mainCard.tabs[selectedTarget.index];
        if (!tab) return renderSlideOverview("ecosystem-main");
        return (
          <div className="space-y-4">
            <Field label="Tên tab">
              <input
                type="text"
                value={tab.label}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        tabs: d.ecosystem.mainCard.tabs.map((t, i) =>
                          i === selectedTarget.index
                            ? { ...t, label: e.target.value }
                            : t
                        ),
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Nội dung mô tả">
              <textarea
                rows={4}
                value={tab.body}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      mainCard: {
                        ...d.ecosystem.mainCard,
                        tabs: d.ecosystem.mainCard.tabs.map((t, i) =>
                          i === selectedTarget.index
                            ? { ...t, body: e.target.value }
                            : t
                        ),
                      },
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <StringListEditor
              label="Điểm nổi bật"
              items={tab.highlights}
              addLabel="Thêm dòng"
              onChange={(next) =>
                onUpdateContent((d) => ({
                  ...d,
                  ecosystem: {
                    ...d.ecosystem,
                    mainCard: {
                      ...d.ecosystem.mainCard,
                      tabs: d.ecosystem.mainCard.tabs.map((t, i) =>
                        i === selectedTarget.index
                          ? { ...t, highlights: next }
                          : t
                      ),
                    },
                  },
                }))
              }
            />
          </div>
        );
      }

      case "eco-card": {
        const card = content.ecosystem.secondaryCards[selectedTarget.index];
        if (!card) return renderSlideOverview("ecosystem-cards");
        return (
          <div className="space-y-4">
            <Field label="Nhãn thẻ">
              <input
                type="text"
                value={card.badge}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                        i === selectedTarget.index
                          ? { ...c, badge: e.target.value }
                          : c
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Biểu tượng">
              <div className="grid grid-cols-2 gap-1.5">
                {ICON_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      onUpdateContent((d) => ({
                        ...d,
                        ecosystem: {
                          ...d.ecosystem,
                          secondaryCards: d.ecosystem.secondaryCards.map(
                            (c, i) =>
                              i === selectedTarget.index
                                ? { ...c, icon: opt.value }
                                : c
                          ),
                        },
                      }))
                    }
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold ${
                      card.icon === opt.value
                        ? "border-[#0094e8] bg-[#dcf4fc] text-[#006ba8]"
                        : "border-[#dce7f2] bg-white text-[#3b5272]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Tiêu đề">
              <input
                type="text"
                value={card.title}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                        i === selectedTarget.index
                          ? { ...c, title: e.target.value }
                          : c
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Mô tả">
              <textarea
                rows={4}
                value={card.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                        i === selectedTarget.index
                          ? { ...c, description: e.target.value }
                          : c
                      ),
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <StringListEditor
              label="Danh sách lợi ích"
              items={card.benefits}
              addLabel="Thêm lợi ích"
              onChange={(next) =>
                onUpdateContent((d) => ({
                  ...d,
                  ecosystem: {
                    ...d.ecosystem,
                    secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                      i === selectedTarget.index ? { ...c, benefits: next } : c
                    ),
                  },
                }))
              }
            />
            <Field label="Nhãn liên kết cuối thẻ">
              <input
                type="text"
                value={card.ctaLabel}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                        i === selectedTarget.index
                          ? { ...c, ctaLabel: e.target.value }
                          : c
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Đường dẫn liên kết">
              <input
                type="text"
                value={card.ctaHref}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                        i === selectedTarget.index
                          ? { ...c, ctaHref: e.target.value }
                          : c
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <label className="flex items-center gap-2 text-xs font-medium text-[#001c48]">
              <input
                type="checkbox"
                checked={card.ctaExternal}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    ecosystem: {
                      ...d.ecosystem,
                      secondaryCards: d.ecosystem.secondaryCards.map((c, i) =>
                        i === selectedTarget.index
                          ? { ...c, ctaExternal: e.target.checked }
                          : c
                      ),
                    },
                  }))
                }
                className="h-4 w-4 accent-[#0094e8]"
              />
              Mở liên kết trong tab mới
            </label>
          </div>
        );
      }

      case "eff-header":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn mục">
              <input
                type="text"
                value={content.efficiency.eyebrow}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: { ...d.efficiency, eyebrow: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề khối">
              <textarea
                rows={3}
                value={content.efficiency.headline}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: { ...d.efficiency, headline: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Mô tả khối">
              <textarea
                rows={4}
                value={content.efficiency.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: {
                      ...d.efficiency,
                      description: e.target.value,
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );

      case "eff-image":
        return (
          <div className="space-y-4">
            <ImagePickerControl
              label="Ảnh khoang rửa tiêu chuẩn"
              imageUrl={content.efficiency.featureImage}
              altText={content.efficiency.featureImageAlt}
              onImageUrlChange={(url) =>
                onUpdateContent((d) => ({
                  ...d,
                  efficiency: { ...d.efficiency, featureImage: url },
                }))
              }
              onAltTextChange={(alt) =>
                onUpdateContent((d) => ({
                  ...d,
                  efficiency: { ...d.efficiency, featureImageAlt: alt },
                }))
              }
            />
            <Field label="Dòng chú thích dưới ảnh">
              <input
                type="text"
                value={content.efficiency.featureCaption}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: {
                      ...d.efficiency,
                      featureCaption: e.target.value,
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "eff-pillar": {
        const pillar = content.efficiency.pillars[selectedTarget.index];
        if (!pillar) return renderSlideOverview("efficiency");
        return (
          <div className="space-y-3.5">
            <Field label="Số thứ tự">
              <input
                type="text"
                value={pillar.number}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: {
                      ...d.efficiency,
                      pillars: d.efficiency.pillars.map((p, i) =>
                        i === selectedTarget.index
                          ? { ...p, number: e.target.value }
                          : p
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề trụ cột">
              <input
                type="text"
                value={pillar.title}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: {
                      ...d.efficiency,
                      pillars: d.efficiency.pillars.map((p, i) =>
                        i === selectedTarget.index
                          ? { ...p, title: e.target.value }
                          : p
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Mô tả">
              <textarea
                rows={4}
                value={pillar.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    efficiency: {
                      ...d.efficiency,
                      pillars: d.efficiency.pillars.map((p, i) =>
                        i === selectedTarget.index
                          ? { ...p, description: e.target.value }
                          : p
                      ),
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );
      }

      case "proc-header":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn mục">
              <input
                type="text"
                value={content.process.eyebrow}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, eyebrow: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề khối">
              <textarea
                rows={3}
                value={content.process.headline}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, headline: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Mô tả khối">
              <textarea
                rows={3}
                value={content.process.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, description: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );

      case "proc-cta":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn phụ khung chi tiết">
              <input
                type="text"
                value={content.process.panelSubtitle}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, panelSubtitle: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Nhãn nút tư vấn">
              <input
                type="text"
                value={content.process.ctaLabel}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: { ...d.process, ctaLabel: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "proc-step": {
        const step = content.process.steps[selectedTarget.index];
        if (!step) return renderSlideOverview("process");
        return (
          <div className="space-y-3.5">
            <Field label="Mã bước">
              <input
                type="text"
                value={step.step}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: {
                      ...d.process,
                      steps: d.process.steps.map((s, i) =>
                        i === selectedTarget.index
                          ? { ...s, step: e.target.value }
                          : s
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề bước">
              <input
                type="text"
                value={step.title}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: {
                      ...d.process,
                      steps: d.process.steps.map((s, i) =>
                        i === selectedTarget.index
                          ? { ...s, title: e.target.value }
                          : s
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Phụ đề ngắn">
              <input
                type="text"
                value={step.subtitle}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: {
                      ...d.process,
                      steps: d.process.steps.map((s, i) =>
                        i === selectedTarget.index
                          ? { ...s, subtitle: e.target.value }
                          : s
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Mô tả chi tiết">
              <textarea
                rows={4}
                value={step.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: {
                      ...d.process,
                      steps: d.process.steps.map((s, i) =>
                        i === selectedTarget.index
                          ? { ...s, description: e.target.value }
                          : s
                      ),
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <StringListEditor
              label="Hạng mục chính"
              items={step.deliverables}
              addLabel="Thêm hạng mục"
              onChange={(next) =>
                onUpdateContent((d) => ({
                  ...d,
                  process: {
                    ...d.process,
                    steps: d.process.steps.map((s, i) =>
                      i === selectedTarget.index
                        ? { ...s, deliverables: next }
                        : s
                    ),
                  },
                }))
              }
            />
            <Field label="Kết quả đầu ra">
              <textarea
                rows={2}
                value={step.outcome}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    process: {
                      ...d.process,
                      steps: d.process.steps.map((s, i) =>
                        i === selectedTarget.index
                          ? { ...s, outcome: e.target.value }
                          : s
                      ),
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );
      }

      case "ins-header":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn mục">
              <input
                type="text"
                value={content.insights.eyebrow}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: { ...d.insights, eyebrow: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề khối">
              <textarea
                rows={3}
                value={content.insights.headline}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: { ...d.insights, headline: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Mô tả khối">
              <textarea
                rows={3}
                value={content.insights.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: { ...d.insights, description: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
          </div>
        );

      case "ins-categories":
        return (
          <StringListEditor
            label="Danh mục lọc bài viết"
            items={content.insights.categories}
            placeholder="Ví dụ: Vận hành"
            addLabel="Thêm chủ đề"
            minItems={1}
            onChange={(next) =>
              onUpdateContent((d) => ({
                ...d,
                insights: { ...d.insights, categories: next },
              }))
            }
          />
        );

      case "ins-article": {
        const article = content.insights.articles[selectedTarget.index];
        if (!article) return renderSlideOverview("insights");
        return (
          <div className="space-y-3.5">
            <Field label="Chủ đề">
              <select
                value={article.category}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: {
                      ...d.insights,
                      articles: d.insights.articles.map((a, i) =>
                        i === selectedTarget.index
                          ? { ...a, category: e.target.value }
                          : a
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              >
                {content.insights.categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Thời lượng đọc">
              <input
                type="text"
                value={article.readTime}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: {
                      ...d.insights,
                      articles: d.insights.articles.map((a, i) =>
                        i === selectedTarget.index
                          ? { ...a, readTime: e.target.value }
                          : a
                      ),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề bài viết">
              <textarea
                rows={3}
                value={article.title}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: {
                      ...d.insights,
                      articles: d.insights.articles.map((a, i) =>
                        i === selectedTarget.index
                          ? { ...a, title: e.target.value }
                          : a
                      ),
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Đoạn trích ngoài thẻ">
              <textarea
                rows={3}
                value={article.excerpt}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    insights: {
                      ...d.insights,
                      articles: d.insights.articles.map((a, i) =>
                        i === selectedTarget.index
                          ? { ...a, excerpt: e.target.value }
                          : a
                      ),
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#001c48]">
                  Nội dung trong hộp đọc ({article.summaryParagraphs.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateContent((d) => ({
                      ...d,
                      insights: {
                        ...d.insights,
                        articles: d.insights.articles.map((a, i) =>
                          i === selectedTarget.index
                            ? {
                                ...a,
                                summaryParagraphs: [...a.summaryParagraphs, ""],
                              }
                            : a
                        ),
                      },
                    }))
                  }
                  className="text-[11px] font-semibold text-[#006ba8]"
                >
                  + Thêm đoạn
                </button>
              </div>
              {article.summaryParagraphs.map((para, pIdx) => (
                <div key={pIdx} className="space-y-1">
                  <textarea
                    rows={3}
                    value={para}
                    onChange={(e) =>
                      onUpdateContent((d) => ({
                        ...d,
                        insights: {
                          ...d.insights,
                          articles: d.insights.articles.map((a, i) =>
                            i === selectedTarget.index
                              ? {
                                  ...a,
                                  summaryParagraphs: a.summaryParagraphs.map(
                                    (x, j) => (j === pIdx ? e.target.value : x)
                                  ),
                                }
                              : a
                          ),
                        },
                      }))
                    }
                    className={TEXTAREA_CLASS}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateContent((d) => ({
                        ...d,
                        insights: {
                          ...d.insights,
                          articles: d.insights.articles.map((a, i) =>
                            i === selectedTarget.index
                              ? {
                                  ...a,
                                  summaryParagraphs: a.summaryParagraphs.filter(
                                    (_, j) => j !== pIdx
                                  ),
                                }
                              : a
                          ),
                        },
                      }))
                    }
                    className="text-[10px] font-semibold text-red-600 hover:underline"
                  >
                    Xóa đoạn này
                  </button>
                </div>
              ))}
            </div>
            <StringListEditor
              label="Điểm rút ra chính"
              items={article.keyPoints}
              addLabel="Thêm điểm"
              onChange={(next) =>
                onUpdateContent((d) => ({
                  ...d,
                  insights: {
                    ...d.insights,
                    articles: d.insights.articles.map((a, i) =>
                      i === selectedTarget.index ? { ...a, keyPoints: next } : a
                    ),
                  },
                }))
              }
            />
          </div>
        );
      }

      case "contact-header":
        return (
          <div className="space-y-3.5">
            <Field label="Nhãn mục">
              <input
                type="text"
                value={content.contact.eyebrow}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: { ...d.contact, eyebrow: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tiêu đề">
              <textarea
                rows={3}
                value={content.contact.headline}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: { ...d.contact, headline: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Mô tả">
              <textarea
                rows={4}
                value={content.contact.description}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: { ...d.contact, description: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Nhãn nút Zalo">
              <input
                type="text"
                value={content.contact.zaloCtaLabel}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: { ...d.contact, zaloCtaLabel: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "contact-channels":
        return (
          <div className="space-y-3.5">
            <Field label="Hotline hiển thị">
              <input
                type="text"
                value={content.brand.contact.hotlineDisplay}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      contact: {
                        ...d.brand.contact,
                        hotlineDisplay: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Số điện thoại gọi/Zalo (chỉ số)" hint="Tự động tạo link tel: và zalo.me">
              <input
                type="text"
                value={content.brand.contact.hotlineRaw}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      contact: {
                        ...d.brand.contact,
                        hotlineRaw: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Email liên hệ">
              <input
                type="email"
                value={content.brand.contact.email}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      contact: { ...d.brand.contact, email: e.target.value },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Link Google Maps">
              <input
                type="text"
                value={content.brand.contact.googleMapsUrl}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      contact: {
                        ...d.brand.contact,
                        googleMapsUrl: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tên thương hiệu nhánh Rửa xe 24h">
              <input
                type="text"
                value={content.brand.carWashBranch.name}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      carWashBranch: {
                        ...d.brand.carWashBranch,
                        name: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="URL thương hiệu Rửa xe 24h">
              <input
                type="text"
                value={content.brand.carWashBranch.url}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      carWashBranch: {
                        ...d.brand.carWashBranch,
                        url: e.target.value,
                      },
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "contact-form":
        return (
          <div className="space-y-4">
            <Field label="Tiêu đề biểu mẫu">
              <input
                type="text"
                value={content.contact.formTitle}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: { ...d.contact, formTitle: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Mô tả biểu mẫu">
              <textarea
                rows={3}
                value={content.contact.formDescription}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    contact: {
                      ...d.contact,
                      formDescription: e.target.value,
                    },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <StringListEditor
              label="Lựa chọn mảng quan tâm"
              items={content.contact.interestOptions}
              addLabel="Thêm lựa chọn"
              minItems={1}
              onChange={(next) =>
                onUpdateContent((d) => ({
                  ...d,
                  contact: { ...d.contact, interestOptions: next },
                }))
              }
            />
          </div>
        );

      case "brand-identity":
        return (
          <div className="space-y-4">
            <ImagePickerControl
              label="Logo thương hiệu (Header & Footer)"
              imageUrl={content.brand.logoUrl}
              allowEmpty
              onImageUrlChange={(url) =>
                onUpdateContent((d) => ({
                  ...d,
                  brand: { ...d.brand, logoUrl: url },
                }))
              }
            />
            <Field label="Tên thương hiệu">
              <input
                type="text"
                value={content.brand.brandName}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: { ...d.brand, brandName: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Tên pháp lý công ty">
              <input
                type="text"
                value={content.brand.legalName}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: { ...d.brand, legalName: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Mã số thuế">
              <input
                type="text"
                value={content.brand.taxId}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: { ...d.brand, taxId: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Slogan">
              <input
                type="text"
                value={content.brand.slogan}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: { ...d.brand, slogan: e.target.value },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
            <Field label="Mô tả ngắn Footer">
              <textarea
                rows={3}
                value={content.brand.footerSummary}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: { ...d.brand, footerSummary: e.target.value },
                  }))
                }
                className={TEXTAREA_CLASS}
              />
            </Field>
            <Field label="Năm bản quyền">
              <input
                type="number"
                value={content.brand.copyrightYear}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      copyrightYear:
                        Number(e.target.value) || new Date().getFullYear(),
                    },
                  }))
                }
                className={INPUT_CLASS}
              />
            </Field>
          </div>
        );

      case "brand-nav":
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#001c48]">
                Liên kết menu Header
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      navLinks: [
                        ...d.brand.navLinks,
                        {
                          id: createUid("nav"),
                          label: "Mục mới",
                          href: "/#he-sinh-thai",
                        },
                      ],
                    },
                  }))
                }
                className="text-[11px] font-semibold text-[#006ba8]"
              >
                + Thêm mục
              </button>
            </div>
            {content.brand.navLinks.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-2 rounded-xl border border-[#dce7f2] bg-[#f8fbff] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#3b5272]">
                    Mục #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateContent((d) => ({
                        ...d,
                        brand: {
                          ...d.brand,
                          navLinks: d.brand.navLinks.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                    className="text-[10px] font-semibold text-red-600"
                  >
                    Xóa
                  </button>
                </div>
                <input
                  type="text"
                  value={item.label}
                  placeholder="Nhãn hiển thị"
                  onChange={(e) =>
                    onUpdateContent((d) => ({
                      ...d,
                      brand: {
                        ...d.brand,
                        navLinks: d.brand.navLinks.map((n, i) =>
                          i === idx ? { ...n, label: e.target.value } : n
                        ),
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  value={item.href}
                  placeholder="/#he-sinh-thai"
                  onChange={(e) =>
                    onUpdateContent((d) => ({
                      ...d,
                      brand: {
                        ...d.brand,
                        navLinks: d.brand.navLinks.map((n, i) =>
                          i === idx ? { ...n, href: e.target.value } : n
                        ),
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            ))}
          </div>
        );

      case "brand-footer-ecosystem":
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#001c48]">
                Mục Hệ sinh thái Footer
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateContent((d) => ({
                    ...d,
                    brand: {
                      ...d.brand,
                      ecosystemFooterItems: [
                        ...d.brand.ecosystemFooterItems,
                        {
                          id: createUid("eco-footer"),
                          name: "Mục mới",
                          description: "Mô tả ngắn",
                          href: "/#he-sinh-thai",
                          external: false,
                        },
                      ],
                    },
                  }))
                }
                className="text-[11px] font-semibold text-[#006ba8]"
              >
                + Thêm mục
              </button>
            </div>
            {content.brand.ecosystemFooterItems.map((item, idx) => (
              <div
                key={item.id}
                className="space-y-2 rounded-xl border border-[#dce7f2] bg-[#f8fbff] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#3b5272]">
                    Mục #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateContent((d) => ({
                        ...d,
                        brand: {
                          ...d.brand,
                          ecosystemFooterItems:
                            d.brand.ecosystemFooterItems.filter(
                              (_, i) => i !== idx
                            ),
                        },
                      }))
                    }
                    className="text-[10px] font-semibold text-red-600"
                  >
                    Xóa
                  </button>
                </div>
                <input
                  type="text"
                  value={item.name}
                  placeholder="Tên mục"
                  onChange={(e) =>
                    onUpdateContent((d) => ({
                      ...d,
                      brand: {
                        ...d.brand,
                        ecosystemFooterItems:
                          d.brand.ecosystemFooterItems.map((x, i) =>
                            i === idx ? { ...x, name: e.target.value } : x
                          ),
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  value={item.description}
                  placeholder="Mô tả ngắn"
                  onChange={(e) =>
                    onUpdateContent((d) => ({
                      ...d,
                      brand: {
                        ...d.brand,
                        ecosystemFooterItems:
                          d.brand.ecosystemFooterItems.map((x, i) =>
                            i === idx
                              ? { ...x, description: e.target.value }
                              : x
                          ),
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
                <input
                  type="text"
                  value={item.href}
                  placeholder="Đường dẫn"
                  onChange={(e) =>
                    onUpdateContent((d) => ({
                      ...d,
                      brand: {
                        ...d.brand,
                        ecosystemFooterItems:
                          d.brand.ecosystemFooterItems.map((x, i) =>
                            i === idx ? { ...x, href: e.target.value } : x
                          ),
                      },
                    }))
                  }
                  className={INPUT_CLASS}
                />
                <label className="flex items-center gap-2 text-[11px] font-medium text-[#001c48]">
                  <input
                    type="checkbox"
                    checked={item.external}
                    onChange={(e) =>
                      onUpdateContent((d) => ({
                        ...d,
                        brand: {
                          ...d.brand,
                          ecosystemFooterItems:
                            d.brand.ecosystemFooterItems.map((x, i) =>
                              i === idx
                                ? { ...x, external: e.target.checked }
                                : x
                            ),
                        },
                      }))
                    }
                    className="h-3.5 w-3.5 accent-[#0094e8]"
                  />
                  Mở tab mới
                </label>
              </div>
            ))}
          </div>
        );

      case "brand-socials":
        return (
          <div className="space-y-3">
            {content.brand.socials.map((social, idx) => (
              <div
                key={social.id}
                className="space-y-2 rounded-xl border border-[#dce7f2] bg-[#f8fbff] p-3"
              >
                <p className="text-[11px] font-bold text-[#001c48] uppercase">
                  {social.label}
                </p>
                <Field label="Tên hiển thị">
                  <input
                    type="text"
                    value={social.name}
                    onChange={(e) =>
                      onUpdateContent((d) => ({
                        ...d,
                        brand: {
                          ...d.brand,
                          socials: d.brand.socials.map((s, i) =>
                            i === idx ? { ...s, name: e.target.value } : s
                          ),
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="URL kênh">
                  <input
                    type="text"
                    value={social.href}
                    onChange={(e) =>
                      onUpdateContent((d) => ({
                        ...d,
                        brand: {
                          ...d.brand,
                          socials: d.brand.socials.map((s, i) =>
                            i === idx ? { ...s, href: e.target.value } : s
                          ),
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
              </div>
            ))}
          </div>
        );

      case "site-seo": {
        const activeFavicon =
          content.seo.faviconUrl.trim() || content.brand.logoUrl;
        const titleLen = content.seo.pageTitle.trim().length;
        const descLen = content.seo.metaDescription.trim().length;
        const displayHost = content.brand.siteUrl
          .replace(/^https?:\/\//, "")
          .replace(/\/.*$/, "");

        return (
          <div className="space-y-4">
            {/* Live mini browser tab & search snippet preview */}
            <div className="rounded-xl border border-[#dce7f2] bg-[#f4faff] p-3">
              <p className="mb-2 text-[10px] font-bold tracking-wider text-[#006ba8] uppercase">
                Xem trước tab trình duyệt
              </p>
              <div className="rounded-lg border border-[#dce7f2] bg-[#e9eff6] px-2 pt-2">
                <div className="inline-flex max-w-full items-center gap-2 rounded-t-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#001c48] shadow-2xs">
                  <span className="relative h-4 w-4 shrink-0 overflow-hidden rounded-xs bg-slate-50">
                    {activeFavicon ? (
                      <CmsImage
                        src={activeFavicon}
                        alt="Favicon preview"
                        width={16}
                        height={16}
                        className="h-4 w-4 object-contain"
                      />
                    ) : null}
                  </span>
                  <span className="truncate">
                    {content.seo.pageTitle || "Chưa có tiêu đề trang"}
                  </span>
                </div>
                <div className="truncate bg-white px-2.5 py-1 text-[10px] text-[#3b5272]">
                  {displayHost || "ezwash.vn"}
                </div>
              </div>
            </div>

            <Field
              label={`Tiêu đề trang (Page Title) · ${titleLen}/60 ký tự`}
              hint="Hiển thị trên tab trình duyệt, bookmark và kết quả tìm kiếm Google."
            >
              <textarea
                rows={2}
                value={content.seo.pageTitle}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    seo: { ...d.seo, pageTitle: e.target.value },
                  }))
                }
                placeholder="VD: EZ Wash — Hệ Sinh Thái Làm Sạch Tự Động 24/7"
                className={TEXTAREA_CLASS}
              />
            </Field>

            <Field
              label="Mẫu tiêu đề trang con"
              hint="Dùng %s làm vị trí tên trang con (VD: %s | EZ Wash)."
            >
              <input
                type="text"
                value={content.seo.titleTemplate}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    seo: { ...d.seo, titleTemplate: e.target.value },
                  }))
                }
                placeholder="%s | EZ Wash"
                className={INPUT_CLASS}
              />
            </Field>

            <Field
              label={`Mô tả SEO (Meta Description) · ${descLen}/160 ký tự`}
              hint="Đoạn mô tả ngắn hiển thị khi chia sẻ link và trên Google."
            >
              <textarea
                rows={4}
                value={content.seo.metaDescription}
                onChange={(e) =>
                  onUpdateContent((d) => ({
                    ...d,
                    seo: { ...d.seo, metaDescription: e.target.value },
                  }))
                }
                placeholder="Mô tả ngắn gọn về website..."
                className={TEXTAREA_CLASS}
              />
            </Field>

            <ImagePickerControl
              label="Favicon (Biểu tượng tab trình duyệt)"
              imageUrl={content.seo.faviconUrl}
              allowEmpty
              acceptIco
              previewMode="icon"
              emptyResetLabel="Dùng logo thương hiệu"
              onImageUrlChange={(url) =>
                onUpdateContent((d) => ({
                  ...d,
                  seo: { ...d.seo, faviconUrl: url },
                }))
              }
            />
          </div>
        );
      }
    }
  }

  return (
    <aside className="flex h-full w-full flex-col border-l border-[#dce7f2] bg-white">
      <div className="border-b border-[#dce7f2] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold tracking-wider text-[#006ba8] uppercase">
            Slide {activeSlide.number} · Thuộc tính
          </p>
          {selectedTarget.kind !== "slide" ? (
            <button
              type="button"
              onClick={() =>
                onSelectTarget({ kind: "slide", slideId: activeSlideId })
              }
              className="text-[10px] font-semibold text-[#3b5272] hover:text-[#006ba8]"
            >
              ← Tổng quan
            </button>
          ) : null}
        </div>
        <h2 className="mt-0.5 truncate text-sm font-bold text-[#001c48]">
          {getSelectionLabel(selectedTarget)}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4">{renderInspectorBody()}</div>
    </aside>
  );
}
