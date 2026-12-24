"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isValidImageUrl, SITE_CONFIG } from "@/lib/site-config";

function BrandMark() {
  if (isValidImageUrl(SITE_CONFIG.images.logo)) {
    return (
      <Image
        src={SITE_CONFIG.images.logo}
        alt="Logo hệ sinh thái EZ Wash"
        width={64}
        height={64}
        sizes="56px"
        loading="eager"
        className="h-14 w-14 object-contain"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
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
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-extrabold tracking-tight text-ez-navy">
          EZ <span className="text-ez-primary">Wash</span>
        </span>
        <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
          Clean Fast. Shine Last.
        </span>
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

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ez-ice bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          aria-label={`Trang chủ ${SITE_CONFIG.brandName}`}
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandMark />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {SITE_CONFIG.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ez-navy transition-colors hover:bg-ez-ice/60 hover:text-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <a
            href={SITE_CONFIG.contact.telHref}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full border border-ez-sky bg-ez-ice px-3.5 text-sm font-semibold text-ez-navy transition-colors hover:border-ez-primary hover:bg-ez-ice/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
            aria-label={`Gọi hotline ${SITE_CONFIG.contact.hotlineDisplay}`}
          >
            <PhoneIcon className="h-4 w-4 text-ez-primary-dark" />
            <span>{SITE_CONFIG.contact.hotlineDisplay}</span>
          </a>

          <a
            href={SITE_CONFIG.carWashBranch.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-ez-primary px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <span>{SITE_CONFIG.carWashBranch.name}</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE_CONFIG.carWashBranch.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full bg-ez-primary px-3.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary md:hidden"
          >
            <span>{SITE_CONFIG.carWashBranch.name}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-white text-ez-navy transition-colors hover:bg-ez-ice/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
          >
            <MenuIcon open={mobileMenuOpen} />
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-ez-ice bg-white shadow-lg lg:hidden"
        >
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-4 sm:px-6">
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
              {SITE_CONFIG.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-base font-medium text-ez-navy transition-colors hover:bg-ez-ice/60 hover:text-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 border-t border-border-subtle pt-4">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.contact.telHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-ez-sky bg-ez-ice px-4 text-sm font-semibold text-ez-navy transition-colors hover:border-ez-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  <PhoneIcon className="h-4 w-4 text-ez-primary-dark" />
                  <span>Hotline {SITE_CONFIG.contact.hotlineDisplay}</span>
                </a>

                <a
                  href={SITE_CONFIG.contact.zaloHref}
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
                href={SITE_CONFIG.carWashBranch.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-ez-primary px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
              >
                <span>Khám phá {SITE_CONFIG.carWashBranch.name}</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
