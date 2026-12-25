"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CmsImage from "@/components/CmsImage";
import {
  deriveContactLinks,
  isSafeImageUrl,
  isSafeUrl,
  type SiteContent,
} from "@/lib/content-schema";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

function BrandMark({
  logoUrl,
  brandName,
}: {
  logoUrl: string;
  brandName: string;
}) {
  if (logoUrl && isSafeImageUrl(logoUrl)) {
    return (
      <CmsImage
        src={logoUrl}
        alt={`Logo hệ sinh thái ${brandName}`}
        width={144}
        height={144}
        sizes="(max-width: 768px) 56px, (max-width: 1024px) 64px, 72px"
        priority
        className="h-14 w-auto object-contain md:h-16 lg:h-[72px]"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="44"
        height="44"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-11 w-11 shrink-0 md:h-12 md:w-12"
      >
        <rect width="36" height="36" rx="10" fill="#001C48" />
        <path
          d="M18 6.5C18 6.5 10 15.1 10 21.1C10 25.5183 13.5817 29.1 18 29.1C22.4183 29.1 26 25.5183 26 21.1C26 15.1 18 6.5 18 6.5Z"
          fill="#0094E8"
        />
        <path
          d="M14.2 21.4C14.2 19.3 15.3 17 16.9 14.9C15.1 17.5 14.9 20.5 16.2 22.8C17.1 24.4 18.8 25.4 20.6 25.5C19.8 26.2 18.8 26.6 17.6 26.6C15.5 26.6 14.2 24.4 14.2 21.4Z"
          fill="#7CC8F0"
        />
        <path
          d="M24.2 8.2L24.9 10.1L26.8 10.8L24.9 11.5L24.2 13.4L23.5 11.5L21.6 10.8L23.5 10.1L24.2 8.2Z"
          fill="#DCF4FC"
        />
      </svg>
      <span className="text-2xl font-extrabold tracking-tight text-ez-navy">
        {brandName}
      </span>
    </span>
  );
}

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      {open ? (
        <>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

interface HeaderProps {
  brand?: SiteContent["brand"];
}

export default function Header({
  brand = DEFAULT_SITE_CONTENT.brand,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const contactLinks = deriveContactLinks(brand.contact);
  const branchUrl = isSafeUrl(brand.carWashBranch.url)
    ? brand.carWashBranch.url
    : DEFAULT_SITE_CONTENT.brand.carWashBranch.url;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sections = brand.navLinks
      .map((item) => {
        const hashIndex = item.href.indexOf("#");
        if (hashIndex === -1) return null;
        const id = item.href.slice(hashIndex + 1);
        const element = document.getElementById(id);
        return element ? { href: item.href, element } : null;
      })
      .filter(
        (entry): entry is { href: string; element: HTMLElement } =>
          entry !== null
      );

    if (sections.length === 0) return;

    const hrefByElement = new Map<Element, string>(
      sections.map((entry) => [entry.element, entry.href])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveHref("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          const matchedHref = hrefByElement.get(visible[0].target);
          if (matchedHref) {
            setActiveHref(matchedHref);
          }
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    for (const { element } of sections) {
      observer.observe(element);
    }

    function handleScroll() {
      if (window.scrollY < 160) {
        setActiveHref("");
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [brand.navLinks]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-100/80 bg-white/80 shadow-[0_4px_24px_rgba(0,28,72,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-24 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          aria-label={`Trang chủ ${brand.brandName}`}
          onClick={() => {
            setMobileMenuOpen(false);
            setActiveHref("");
          }}
        >
          <BrandMark logoUrl={brand.logoUrl} brandName={brand.brandName} />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center rounded-full border border-sky-200/75 bg-sky-50/75 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_8px_24px_rgba(0,148,232,0.08)] backdrop-blur-xl lg:flex lg:gap-1 xl:gap-1.5"
        >
          {brand.navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <Link
                key={item.id}
                href={isSafeUrl(item.href) ? item.href : "/"}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveHref(item.href)}
                className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-2 text-[15px] font-semibold transition-all duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary xl:px-4 xl:py-2.5 xl:text-base ${
                  isActive
                    ? "border-ez-primary/50 bg-gradient-to-b from-white to-sky-50/95 text-ez-primary-dark shadow-[0_6px_18px_rgba(0,148,232,0.2)]"
                    : "border-white/80 bg-white/65 text-ez-navy shadow-[0_1px_4px_rgba(0,28,72,0.05)] hover:-translate-y-0.5 hover:border-ez-primary/45 hover:bg-white hover:text-ez-primary-dark hover:shadow-[0_8px_20px_rgba(0,148,232,0.16)]"
                }`}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-ez-primary shadow-[0_0_8px_rgba(0,148,232,0.75)]"
                  />
                ) : null}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={contactLinks.telHref}
            className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-ez-sky/80 bg-ez-ice/75 px-4 text-sm font-semibold text-ez-navy transition-all hover:-translate-y-0.5 hover:border-ez-primary hover:bg-ez-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
            aria-label={`Gọi hotline ${brand.contact.hotlineDisplay}`}
          >
            <PhoneIcon className="h-4 w-4 text-ez-primary-dark" />
            <span>{brand.contact.hotlineDisplay}</span>
          </a>

          <a
            href={branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-ez-primary px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(0,148,232,0.28)] transition-all hover:-translate-y-0.5 hover:bg-ez-primary-dark hover:shadow-[0_10px_24px_rgba(0,148,232,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <span>{brand.carWashBranch.name}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={branchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1 whitespace-nowrap rounded-full bg-ez-primary px-4 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(0,148,232,0.26)] transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary md:hidden"
          >
            <span>{brand.carWashBranch.name}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-100 bg-white/80 text-ez-navy backdrop-blur-md transition-colors hover:bg-ez-ice/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <MenuIcon open={mobileMenuOpen} />
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-sky-100/80 bg-white/95 shadow-lg backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-4 sm:px-6">
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-2">
              {brand.navLinks.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.id}
                    href={isSafeUrl(item.href) ? item.href : "/"}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex min-h-[46px] items-center gap-2 rounded-xl border px-4 py-3 text-base font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary ${
                      isActive
                        ? "border-ez-primary/50 bg-sky-50/95 text-ez-primary-dark shadow-[0_4px_14px_rgba(0,148,232,0.14)]"
                        : "border-sky-100/90 bg-sky-50/45 text-ez-navy hover:border-ez-primary/45 hover:bg-white hover:text-ez-primary-dark"
                    }`}
                  >
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-ez-primary shadow-[0_0_8px_rgba(0,148,232,0.75)]"
                      />
                    ) : null}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2.5 border-t border-border-subtle pt-4">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={contactLinks.telHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ez-sky bg-ez-ice px-4 text-sm font-semibold text-ez-navy transition-colors hover:border-ez-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  <PhoneIcon className="h-4 w-4 text-ez-primary-dark" />
                  <span>Hotline {brand.contact.hotlineDisplay}</span>
                </a>

                <a
                  href={contactLinks.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface-muted px-4 text-sm font-semibold text-ez-navy transition-colors hover:border-ez-primary hover:text-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  <span>Nhắn Zalo tư vấn</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>

              <a
                href={branchUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-ez-primary px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
              >
                <span>Khám phá {brand.carWashBranch.name}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
