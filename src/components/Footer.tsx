import Image from "next/image";
import Link from "next/link";
import { isValidImageUrl, SITE_CONFIG } from "@/lib/site-config";

function FooterLogo() {
  if (isValidImageUrl(SITE_CONFIG.images.logo)) {
    return (
      <Image
        src={SITE_CONFIG.images.logo}
        alt={SITE_CONFIG.brandName}
        width={156}
        height={44}
        className="h-10 w-auto object-contain"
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

function SocialIcon({
  id,
}: {
  id: (typeof SITE_CONFIG.socials)[number]["id"];
}) {
  if (id === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4.5 w-4.5"
      >
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6h1.7V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3h2.8v8h3.4Z" />
      </svg>
    );
  }

  if (id === "tiktok") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4.5 w-4.5"
      >
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.27 0 .53.04.77.12V9.67a5.66 5.66 0 0 0-.77-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.28 1.37V7.3a4.28 4.28 0 0 1-3.22-1.48Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4.5 w-4.5"
    >
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77A26 26 0 0 0 2 12a26 26 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = "h-4 w-4" }: { className?: string }) {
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
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      id="lien-he"
      className="border-t border-ez-primary/30 bg-ez-navy-deep text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
              aria-label={`Trang chủ ${SITE_CONFIG.brandName}`}
            >
              <FooterLogo />
            </Link>

            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.2em] text-ez-sky uppercase">
                {SITE_CONFIG.slogan}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-white/75">
                {SITE_CONFIG.brandName} phát triển hệ sinh thái vệ sinh thông
                minh gồm {SITE_CONFIG.carWashBranch.name}, hệ thống giặt sấy tự
                động và các dòng sản phẩm tẩy rửa chuyên dụng.
              </p>
            </div>

            <address className="space-y-2.5 text-sm not-italic text-white/85">
              <p className="font-semibold text-white">
                {SITE_CONFIG.legalName}
              </p>
              <p className="text-white/75">
                Mã số thuế:{" "}
                <span className="font-medium text-white">
                  {SITE_CONFIG.taxId}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-0.5">
                <a
                  href={SITE_CONFIG.contact.telHref}
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-ez-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-ez-sky"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Hotline / Zalo: {SITE_CONFIG.contact.hotlineDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-ez-sky/40 bg-ez-primary/15 px-2.5 py-0.5 text-xs font-medium text-ez-ice transition-colors hover:border-ez-sky hover:bg-ez-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <span>Zalo</span>
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
              </div>

              <div>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-ez-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-ez-sky"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </div>

              <div>
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-ez-sky transition-colors hover:text-ez-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Xem bản đồ trên Google Maps</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </address>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <h2 className="text-sm font-semibold tracking-wider text-ez-ice uppercase">
              Hệ sinh thái
            </h2>
            <ul className="space-y-3">
              {SITE_CONFIG.ecosystemItems.map((item) => {
                const content = (
                  <>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-ez-sky">
                      <span>{item.name}</span>
                      {item.external ? (
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-ez-sky" />
                      ) : null}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-white/65">
                      {item.description}
                    </span>
                  </>
                );

                return (
                  <li key={item.name}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-ez-primary/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                      >
                        {content}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group block rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-ez-primary/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                      >
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h2 className="text-sm font-semibold tracking-wider text-ez-ice uppercase">
              Kết nối {SITE_CONFIG.brandName}
            </h2>
            <ul className="space-y-2.5">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-ez-sky/60 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ez-primary/20 text-ez-sky transition-colors group-hover:bg-ez-primary group-hover:text-white">
                        <SocialIcon id={social.id} />
                      </span>
                      <span>{social.name}</span>
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 text-white/50 transition-colors group-hover:text-ez-sky" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={SITE_CONFIG.contact.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ez-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
            >
              <span>Tư vấn qua Zalo</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.legalName}. Bảo lưu mọi
            quyền.
          </p>
          <p className="font-medium tracking-[0.16em] text-ez-sky/90 uppercase">
            {SITE_CONFIG.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
