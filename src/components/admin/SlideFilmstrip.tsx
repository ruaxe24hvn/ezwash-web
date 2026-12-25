"use client";

import CmsImage from "@/components/CmsImage";
import type { SectionId, SiteContent } from "@/lib/content-schema";
import { SLIDE_DEFINITIONS, type SlideDefinition, type SlideId } from "./types";

interface SlideFilmstripProps {
  content: SiteContent;
  activeSlideId: SlideId;
  onSelectSlide: (slideId: SlideId) => void;
  onToggleSectionVisibility: (sectionId: SectionId) => void;
  onMoveSection: (sectionId: SectionId, direction: "up" | "down") => void;
}

function SlideThumbnail({
  slide,
  content,
}: {
  slide: SlideDefinition;
  content: SiteContent;
}) {
  if (slide.id === "hero") {
    return (
      <div className="relative flex h-full w-full items-center gap-2 overflow-hidden bg-gradient-to-br from-[#001c48] via-[#003a75] to-[#005ea8] p-2.5 text-white">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="h-1.5 w-10 rounded-full bg-[#7cc8f0]/60" />
          <p className="line-clamp-3 text-[7.5px] font-extrabold leading-tight">
            {content.hero.headline}
          </p>
          <div className="flex gap-1 pt-0.5">
            <span className="h-2 w-8 rounded-full bg-[#0094e8]" />
            <span className="h-2 w-7 rounded-full border border-white/40 bg-white/10" />
          </div>
        </div>
        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-md border border-white/25 bg-[#001230]">
          {content.hero.heroImage ? (
            <CmsImage
              src={content.hero.heroImage}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : null}
        </div>
      </div>
    );
  }

  if (slide.id === "ecosystem-main") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-white to-[#eaf7ff] p-2.5">
        <div>
          <p className="text-[6px] font-bold tracking-wider text-[#006ba8] uppercase">
            {content.ecosystem.eyebrow}
          </p>
          <p className="mt-0.5 line-clamp-1 text-[7px] font-extrabold text-[#001c48]">
            {content.ecosystem.headline}
          </p>
        </div>
        <div className="rounded-md border border-[#d8e9f6] bg-white/90 p-1.5 shadow-2xs">
          <span className="inline-block rounded-full bg-[#001c48] px-1.5 py-0.5 text-[5px] font-bold text-white">
            {content.ecosystem.mainCard.badgePrimary}
          </span>
          <p className="mt-0.5 line-clamp-1 text-[6.5px] font-bold text-[#001c48]">
            {content.ecosystem.mainCard.title}
          </p>
          <div className="mt-1 flex gap-1">
            {content.ecosystem.mainCard.tabs.slice(0, 3).map((tab, i) => (
              <span
                key={tab.id}
                className={`rounded px-1 py-0.5 text-[5px] font-semibold ${
                  i === 0
                    ? "bg-[#001c48] text-white"
                    : "bg-[#dcf4fc] text-[#006ba8]"
                }`}
              >
                {tab.label.slice(0, 12)}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slide.id === "ecosystem-cards") {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-1.5 bg-gradient-to-b from-white to-[#eaf7ff] p-2.5">
        <p className="text-[6px] font-bold tracking-wider text-[#006ba8] uppercase">
          Mảng bổ trợ ({content.ecosystem.secondaryCards.length})
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {content.ecosystem.secondaryCards.slice(0, 2).map((card) => (
            <div
              key={card.id}
              className="rounded-md border border-[#d8e9f6] bg-white p-1.5 shadow-2xs"
            >
              <span className="inline-block rounded bg-[#dcf4fc] px-1 py-0.5 text-[5px] font-bold text-[#006ba8]">
                {card.badge}
              </span>
              <p className="mt-1 line-clamp-2 text-[6px] font-bold leading-tight text-[#001c48]">
                {card.title}
              </p>
              <div className="mt-1 space-y-0.5">
                <div className="h-1 w-full rounded bg-[#eaf4fb]" />
                <div className="h-1 w-3/4 rounded bg-[#eaf4fb]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slide.id === "efficiency") {
    return (
      <div className="flex h-full w-full items-center gap-2 bg-gradient-to-b from-[#eaf7ff] to-white p-2.5">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[#d8e9f6] bg-[#dcf4fc]">
          {content.efficiency.featureImage ? (
            <CmsImage
              src={content.efficiency.featureImage}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="line-clamp-1 text-[6.5px] font-extrabold text-[#001c48]">
            {content.efficiency.headline}
          </p>
          <div className="grid grid-cols-2 gap-1">
            {content.efficiency.pillars.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="rounded border border-[#d8e9f6] bg-white p-1"
              >
                <span className="text-[5px] font-extrabold text-[#006ba8]">
                  {p.number}
                </span>
                <p className="line-clamp-1 text-[5px] font-semibold text-[#001c48]">
                  {p.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slide.id === "process") {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-1.5 bg-gradient-to-b from-white to-[#eaf7ff] p-2.5">
        <p className="line-clamp-1 text-[6.5px] font-extrabold text-[#001c48]">
          {content.process.headline}
        </p>
        <div className="grid grid-cols-12 gap-1.5">
          <div className="col-span-5 space-y-1">
            {content.process.steps.slice(0, 4).map((s, idx) => (
              <div
                key={s.id}
                className={`flex items-center gap-1 rounded px-1 py-0.5 ${
                  idx === 0
                    ? "bg-[#dcf4fc] text-[#001c48]"
                    : "bg-white text-[#3b5272]"
                }`}
              >
                <span className="text-[5px] font-extrabold">{s.step}</span>
                <span className="truncate text-[5px] font-semibold">
                  {s.title}
                </span>
              </div>
            ))}
          </div>
          <div className="col-span-7 rounded-md border border-[#d8e9f6] bg-white p-1.5">
            <span className="rounded bg-[#001c48] px-1 py-0.5 text-[4.5px] font-bold text-white">
              Bước 01
            </span>
            <p className="mt-1 line-clamp-2 text-[6px] font-bold text-[#001c48]">
              {content.process.steps[0]?.title}
            </p>
            <div className="mt-1 space-y-0.5">
              <div className="h-1 w-full rounded bg-[#eaf4fb]" />
              <div className="h-1 w-4/5 rounded bg-[#eaf4fb]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slide.id === "insights") {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-1.5 bg-gradient-to-b from-[#eaf7ff] to-white p-2.5">
        <p className="line-clamp-1 text-[6.5px] font-extrabold text-[#001c48]">
          {content.insights.headline}
        </p>
        <div className="flex gap-1">
          <span className="rounded-full bg-[#001c48] px-1.5 py-0.5 text-[4.5px] font-semibold text-white">
            Tất cả
          </span>
          {content.insights.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-[#d8e9f6] bg-white px-1.5 py-0.5 text-[4.5px] font-medium text-[#3b5272]"
            >
              {cat}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1">
          {content.insights.articles.slice(0, 3).map((a) => (
            <div
              key={a.id}
              className="rounded border border-[#d8e9f6] bg-white p-1"
            >
              <div className="h-1 w-5 rounded bg-[#dcf4fc]" />
              <p className="mt-1 line-clamp-2 text-[5px] font-bold leading-tight text-[#001c48]">
                {a.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center gap-2 bg-gradient-to-br from-[#001c48] via-[#003166] to-[#005ea8] p-2.5 text-white">
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-[5.5px] font-bold tracking-wider text-[#7cc8f0] uppercase">
          {content.contact.eyebrow}
        </p>
        <p className="line-clamp-2 text-[7px] font-extrabold leading-tight">
          {content.contact.headline}
        </p>
        <p className="text-[5.5px] font-semibold text-[#dcf4fc]">
          {content.brand.contact.hotlineDisplay}
        </p>
      </div>
      <div className="w-16 shrink-0 rounded-md bg-white/95 p-1.5 text-[#001c48]">
        <p className="line-clamp-1 text-[5px] font-bold">
          {content.contact.formTitle}
        </p>
        <div className="mt-1 space-y-0.5">
          <div className="h-1.5 rounded bg-[#eaf4fb]" />
          <div className="h-1.5 rounded bg-[#eaf4fb]" />
          <div className="h-2 rounded-full bg-[#0094e8]" />
        </div>
      </div>
    </div>
  );
}

export default function SlideFilmstrip({
  content,
  activeSlideId,
  onSelectSlide,
  onToggleSectionVisibility,
  onMoveSection,
}: SlideFilmstripProps) {
  const hiddenSet = new Set(content.layout.hiddenSections);
  const order = content.layout.sectionOrder;

  // Order slides following sectionOrder (keeping ecosystem-main and ecosystem-cards adjacent)
  const orderedSlides: SlideDefinition[] = [];
  for (const sectionId of order) {
    const matching = SLIDE_DEFINITIONS.filter((s) => s.sectionId === sectionId);
    orderedSlides.push(...matching);
  }

  return (
    <aside className="flex h-full w-full flex-col border-r border-[#dce7f2] bg-white">
      <div className="flex items-center justify-between border-b border-[#dce7f2] px-4 py-3">
        <div>
          <h2 className="text-xs font-bold tracking-wide text-[#001c48] uppercase">
            Danh sách slide
          </h2>
          <p className="text-[11px] text-[#3b5272]">
            {orderedSlides.length} slide · Sắp xếp thứ tự trang
          </p>
        </div>
        <span className="rounded-full bg-[#eef3f8] px-2 py-0.5 text-[10px] font-bold text-[#001c48]">
          {orderedSlides.length}
        </span>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
        {orderedSlides.map((slide, visualIndex) => {
          const isActive = slide.id === activeSlideId;
          const isHidden = hiddenSet.has(slide.sectionId);
          const sectionIndex = order.indexOf(slide.sectionId);
          const isFirstOfSection =
            orderedSlides.findIndex((s) => s.sectionId === slide.sectionId) ===
            visualIndex;

          return (
            <div
              key={slide.id}
              onClick={() => onSelectSlide(slide.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectSlide(slide.id);
                }
              }}
              className={`group relative cursor-pointer rounded-xl p-1.5 transition-all ${
                isActive
                  ? "bg-[#e8f5fe] ring-2 ring-[#0094e8]"
                  : "hover:bg-[#f4f8fc]"
              } ${isHidden ? "opacity-55" : ""}`}
            >
              {/* Slide thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#dce7f2] bg-white shadow-2xs">
                <SlideThumbnail slide={slide} content={content} />

                <span
                  className={`absolute top-1.5 left-1.5 inline-flex h-4.5 min-w-5 items-center justify-center rounded px-1 text-[9px] font-extrabold shadow-xs ${
                    isActive
                      ? "bg-[#0094e8] text-white"
                      : "bg-[#001c48]/80 text-white"
                  }`}
                >
                  {slide.number}
                </span>

                {isHidden ? (
                  <span className="absolute right-1.5 bottom-1.5 rounded bg-slate-900/80 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                    Đang ẩn
                  </span>
                ) : null}
              </div>

              {/* Meta row */}
              <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
                <span
                  className={`truncate text-[11px] font-semibold ${
                    isActive ? "text-[#006ba8]" : "text-[#001c48]"
                  }`}
                >
                  {slide.shortTitle}
                </span>

                {isFirstOfSection ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 items-center gap-0.5 opacity-80 transition-opacity group-hover:opacity-100"
                  >
                    <button
                      type="button"
                      disabled={sectionIndex <= 0}
                      onClick={() => onMoveSection(slide.sectionId, "up")}
                      title="Đẩy khối lên trên"
                      aria-label={`Đẩy ${slide.shortTitle} lên trên`}
                      className="inline-flex h-5 w-5 items-center justify-center rounded text-[#3b5272] hover:bg-[#dcf4fc] hover:text-[#006ba8] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3 w-3">
                        <path d="m18 15-6-6-6 6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      disabled={sectionIndex >= order.length - 1}
                      onClick={() => onMoveSection(slide.sectionId, "down")}
                      title="Đẩy khối xuống dưới"
                      aria-label={`Đẩy ${slide.shortTitle} xuống dưới`}
                      className="inline-flex h-5 w-5 items-center justify-center rounded text-[#3b5272] hover:bg-[#dcf4fc] hover:text-[#006ba8] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="h-3 w-3">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSectionVisibility(slide.sectionId)}
                      title={isHidden ? "Hiện khối trên trang chủ" : "Ẩn khối trên trang chủ"}
                      aria-label={isHidden ? `Hiện ${slide.shortTitle}` : `Ẩn ${slide.shortTitle}`}
                      className={`inline-flex h-5 w-5 items-center justify-center rounded ${
                        isHidden
                          ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                          : "text-[#3b5272] hover:bg-[#dcf4fc] hover:text-[#006ba8]"
                      }`}
                    >
                      {isHidden ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3 w-3">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3 w-3">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                ) : (
                  <span className="text-[10px] text-[#3b5272]/60">
                    Cùng khối
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
