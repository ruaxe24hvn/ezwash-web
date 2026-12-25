"use client";

import { useEffect, useMemo, useState } from "react";
import CmsImage from "@/components/CmsImage";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomePageView from "@/components/home/HomePageView";
import { deriveContactLinks, type SiteContent } from "@/lib/content-schema";
import { SLIDE_DEFINITIONS, type SlideId } from "./types";

interface PresentationModalProps {
  mode: "slideshow" | "fullpage" | null;
  content: SiteContent;
  initialSlideId: SlideId;
  onClose: () => void;
  onEditSlide: (slideId: SlideId) => void;
}

function SlidePresentationFrame({
  slideId,
  content,
}: {
  slideId: SlideId;
  content: SiteContent;
}) {
  const { hero, ecosystem, efficiency, process, insights, contact, brand } =
    content;
  const contactLinks = deriveContactLinks(brand.contact);

  if (slideId === "hero") {
    return (
      <div className="water-bg-dark flex h-full w-full items-center p-8 text-white sm:p-12 lg:p-16">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#dcf4fc]">
              <span className="h-2 w-2 rounded-full bg-[#7cc8f0]" />
              {hero.badge}
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.14] tracking-tight sm:text-4xl lg:text-5xl">
              {hero.headline}
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-white/85">
              {hero.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex h-11 items-center rounded-full bg-[#0094e8] px-6 text-sm font-semibold text-white">
                {hero.primaryCta.label}
              </span>
              <span className="inline-flex h-11 items-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white">
                {hero.secondaryCta.label}
              </span>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {hero.metrics.map((m) => (
                <div key={m.id} className="water-glass-dark rounded-2xl p-3.5">
                  <p className="text-lg font-extrabold text-white">{m.value}</p>
                  <p className="mt-0.5 text-xs text-[#dcf4fc]/90">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="water-glass-dark rounded-3xl p-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#001230]">
                <CmsImage
                  src={hero.heroImage}
                  alt={hero.heroImageAlt}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-white/95 px-4 py-3 text-[#001c48]">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#006ba8] uppercase">
                    {hero.featureCardEyebrow}
                  </p>
                  <p className="text-sm font-bold">{hero.featureCardTitle}</p>
                </div>
                <span className="rounded-full bg-[#001c48] px-3.5 py-1.5 text-xs font-semibold text-white">
                  {hero.featureCardCtaLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === "ecosystem-main") {
    return (
      <div className="water-bg-light flex h-full w-full flex-col justify-center p-8 sm:p-12 lg:p-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase">
          {ecosystem.eyebrow}
        </p>
        <h2 className="mt-2 max-w-4xl text-3xl font-extrabold leading-tight text-[#001c48] lg:text-4xl">
          {ecosystem.headline}
        </h2>
        <p className="mt-3 max-w-3xl text-base text-[#3b5272]">
          {ecosystem.description}
        </p>
        <div className="water-glass mt-7 rounded-3xl p-7 hover:transform-none">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#001c48] px-3 py-1 text-xs font-semibold text-white uppercase">
              {ecosystem.mainCard.badgePrimary}
            </span>
            <span className="rounded-full border border-[#7cc8f0] bg-white px-3 py-1 text-xs font-semibold text-[#006ba8]">
              {ecosystem.mainCard.badgeSecondary}
            </span>
          </div>
          <h3 className="mt-4 text-2xl font-extrabold text-[#001c48]">
            {ecosystem.mainCard.title}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ecosystem.mainCard.tabs.map((tab) => (
              <div
                key={tab.id}
                className="rounded-2xl border border-[#d8e9f6] bg-white/85 p-5"
              >
                <p className="text-base font-bold text-[#001c48]">{tab.label}</p>
                <p className="mt-2 text-sm text-[#3b5272]">{tab.body}</p>
                <ul className="mt-3 space-y-1.5">
                  {tab.highlights.map((h, i) => (
                    <li key={i} className="text-xs font-medium text-[#001c48]">
                      ✓ {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slideId === "ecosystem-cards") {
    return (
      <div className="water-bg-light flex h-full w-full flex-col justify-center p-8 sm:p-12 lg:p-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase">
          {ecosystem.eyebrow} · Mảng bổ trợ
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ecosystem.secondaryCards.map((card) => (
            <div
              key={card.id}
              className="water-glass rounded-3xl p-7 hover:transform-none"
            >
              <span className="inline-flex rounded-full bg-[#dcf4fc] px-3 py-1 text-xs font-bold text-[#006ba8] uppercase">
                {card.badge}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-[#001c48]">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3b5272]">
                {card.description}
              </p>
              <ul className="mt-5 space-y-2">
                {card.benefits.map((b, i) => (
                  <li key={i} className="text-sm font-medium text-[#001c48]">
                    ✓ {b}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-semibold text-[#006ba8]">
                {card.ctaLabel} →
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slideId === "efficiency") {
    return (
      <div className="water-bg-light-alt flex h-full w-full flex-col justify-center p-8 sm:p-12 lg:p-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase">
          {efficiency.eyebrow}
        </p>
        <h2 className="mt-2 max-w-4xl text-3xl font-extrabold text-[#001c48] lg:text-4xl">
          {efficiency.headline}
        </h2>
        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="water-glass rounded-3xl p-3 hover:transform-none">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#dcf4fc]">
                <CmsImage
                  src={efficiency.featureImage}
                  alt={efficiency.featureImageAlt}
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 rounded-xl bg-[#001c48] px-4 py-3 text-sm font-semibold text-white">
                {efficiency.featureCaption}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {efficiency.pillars.map((p) => (
              <div
                key={p.id}
                className="water-glass rounded-2xl p-5 hover:transform-none"
              >
                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-[#dcf4fc] px-2 text-xs font-extrabold text-[#006ba8]">
                  {p.number}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#001c48]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3b5272]">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slideId === "process") {
    return (
      <div className="water-bg-light flex h-full w-full flex-col justify-center p-8 sm:p-12 lg:p-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase">
          {process.eyebrow}
        </p>
        <h2 className="mt-2 max-w-4xl text-3xl font-extrabold text-[#001c48] lg:text-4xl">
          {process.headline}
        </h2>
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s) => (
            <div
              key={s.id}
              className="water-glass flex flex-col justify-between rounded-2xl p-5 hover:transform-none"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#001c48] text-sm font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug text-[#001c48]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#3b5272]">
                  {s.description}
                </p>
              </div>
              <div className="mt-4 rounded-xl bg-[#f4faff] p-3 text-xs font-medium text-[#006ba8]">
                {s.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slideId === "insights") {
    return (
      <div className="water-bg-light-alt flex h-full w-full flex-col justify-center p-8 sm:p-12 lg:p-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#006ba8] uppercase">
          {insights.eyebrow}
        </p>
        <h2 className="mt-2 max-w-4xl text-3xl font-extrabold text-[#001c48] lg:text-4xl">
          {insights.headline}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {insights.articles.map((a) => (
            <div
              key={a.id}
              className="water-glass rounded-3xl p-6 hover:transform-none"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#dcf4fc] px-3 py-1 text-xs font-semibold text-[#006ba8]">
                  {a.category}
                </span>
                <span className="text-xs text-[#3b5272]">{a.readTime}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug text-[#001c48]">
                {a.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3b5272]">
                {a.excerpt}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="water-bg-dark flex h-full w-full items-center p-8 text-white sm:p-12 lg:p-16">
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.18em] text-[#7cc8f0] uppercase">
            {contact.eyebrow}
          </p>
          <h2 className="text-3xl font-extrabold leading-tight lg:text-4xl">
            {contact.headline}
          </h2>
          <p className="max-w-xl text-base text-white/85">
            {contact.description}
          </p>
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <div className="water-glass-dark rounded-2xl p-4">
              <p className="text-xs text-[#dcf4fc]/80">Hotline / Zalo</p>
              <p className="mt-0.5 text-base font-bold">
                {brand.contact.hotlineDisplay}
              </p>
            </div>
            <div className="water-glass-dark rounded-2xl p-4">
              <p className="text-xs text-[#dcf4fc]/80">Email</p>
              <p className="mt-0.5 text-base font-bold">
                {brand.contact.email}
              </p>
            </div>
            <div className="water-glass-dark rounded-2xl p-4 sm:col-span-2">
              <p className="text-xs text-[#dcf4fc]/80">
                {brand.legalName} · MST {brand.taxId}
              </p>
              <p className="mt-1 text-xs text-white/80">
                {contactLinks.zaloHref} · {brand.slogan}
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="rounded-3xl bg-white/95 p-7 text-[#001c48] shadow-2xl">
            <h3 className="text-2xl font-extrabold">{contact.formTitle}</h3>
            <p className="mt-1.5 text-sm text-[#3b5272]">
              {contact.formDescription}
            </p>
            <div className="mt-5 space-y-3">
              <div className="h-11 rounded-xl border border-[#d8e9f6] bg-[#f4faff]" />
              <div className="h-11 rounded-xl border border-[#d8e9f6] bg-[#f4faff]" />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {contact.interestOptions.map((opt) => (
                  <span
                    key={opt}
                    className="rounded-full bg-[#dcf4fc] px-3 py-1 text-xs font-semibold text-[#006ba8]"
                  >
                    {opt}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex h-12 items-center justify-center rounded-full bg-[#0094e8] text-sm font-semibold text-white">
                Gửi yêu cầu tư vấn
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PresentationModal(props: PresentationModalProps) {
  if (!props.mode) return null;
  return (
    <PresentationModalContent
      key={`${props.mode}-${props.initialSlideId}`}
      {...props}
      mode={props.mode}
    />
  );
}

function PresentationModalContent({
  mode,
  content,
  initialSlideId,
  onClose,
  onEditSlide,
}: Omit<PresentationModalProps, "mode"> & {
  mode: "slideshow" | "fullpage";
}) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const visibleSlides = useMemo(() => {
    const hiddenSet = new Set(content.layout.hiddenSections);
    const list: (typeof SLIDE_DEFINITIONS)[number][] = [];
    for (const secId of content.layout.sectionOrder) {
      if (hiddenSet.has(secId)) continue;
      list.push(...SLIDE_DEFINITIONS.filter((s) => s.sectionId === secId));
    }
    return list.length > 0 ? list : [...SLIDE_DEFINITIONS];
  }, [content.layout.hiddenSections, content.layout.sectionOrder]);

  const initialIndex = Math.max(
    0,
    visibleSlides.findIndex((s) => s.id === initialSlideId)
  );
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const clampedIndex = Math.min(
    currentIndex,
    Math.max(0, visibleSlides.length - 1)
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (mode === "slideshow") {
        if (e.key === "ArrowRight" || e.key === " ") {
          e.preventDefault();
          setCurrentIndex((prev) =>
            Math.min(visibleSlides.length - 1, prev + 1)
          );
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setCurrentIndex((prev) => Math.max(0, prev - 1));
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mode, onClose, visibleSlides.length]);

  if (mode === "fullpage") {
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-[#0f1f38]/95">
        <div className="flex items-center justify-between border-b border-white/15 bg-[#001230] px-5 py-3 text-white">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#0094e8] px-2.5 py-0.5 text-[11px] font-bold uppercase">
              Xem trước toàn trang
            </span>
            <span className="hidden text-xs text-white/75 sm:inline">
              Hiển thị bản nháp hiện tại trước khi xuất bản
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                  viewport === "desktop"
                    ? "bg-[#0094e8] text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Máy tính
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                  viewport === "mobile"
                    ? "bg-[#0094e8] text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                Điện thoại
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              Đóng xem trước
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div
            className={`mx-auto overflow-hidden rounded-2xl bg-white shadow-2xl transition-all ${
              viewport === "mobile" ? "max-w-[390px]" : "max-w-[1440px]"
            }`}
          >
            <Header brand={content.brand} />
            <HomePageView content={content} />
            <Footer brand={content.brand} />
          </div>
        </div>
      </div>
    );
  }

  const activeSlide = visibleSlides[clampedIndex] ?? visibleSlides[0];

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#061327] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#0094e8]/20 px-3 py-1 text-xs font-bold text-[#7cc8f0]">
            Slide {clampedIndex + 1} / {visibleSlides.length}
          </span>
          <span className="text-sm font-semibold text-white">
            {activeSlide.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onEditSlide(activeSlide.id);
              onClose();
            }}
            className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            Sửa slide này
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-bold text-[#001c48] hover:bg-[#dcf4fc]"
          >
            Thoát (Esc)
          </button>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center overflow-y-auto p-4 sm:p-8">
        <div className="min-h-[540px] w-full max-w-6xl overflow-hidden rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.55)] ring-1 ring-white/15">
          <SlidePresentationFrame slideId={activeSlide.id} content={content} />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-6 py-3.5">
        <button
          type="button"
          disabled={clampedIndex <= 0}
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-semibold text-white hover:bg-white/15 disabled:opacity-35"
        >
          ← Slide trước
        </button>

        <div className="flex items-center gap-2">
          {visibleSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Chuyển đến ${s.title}`}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === clampedIndex
                  ? "w-7 bg-[#0094e8]"
                  : "w-2 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={clampedIndex >= visibleSlides.length - 1}
          onClick={() =>
            setCurrentIndex((prev) =>
              Math.min(visibleSlides.length - 1, prev + 1)
            )
          }
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0094e8] px-4 text-xs font-semibold text-white hover:bg-[#006ba8] disabled:opacity-35"
        >
          Slide tiếp →
        </button>
      </div>
    </div>
  );
}
