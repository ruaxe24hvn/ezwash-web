import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getSiteContent } from "@/lib/content-loader";
import { deriveContactLinks } from "@/lib/content-schema";

export default async function NotFound() {
  const content = await getSiteContent();
  const { brand } = content;
  const contactLinks = deriveContactLinks(brand.contact);

  return (
    <>
      <Header brand={brand} />
      <main className="flex flex-1 items-center justify-center bg-surface-muted px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <section className="w-full max-w-2xl rounded-3xl border border-ez-ice bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-ez-ice px-4 py-1.5 text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
            <span className="h-2 w-2 rounded-full bg-ez-primary" />
            <span>Lỗi 404 · Không tìm thấy trang</span>
          </div>

          <p
            aria-hidden="true"
            className="mt-6 text-6xl font-extrabold leading-none tracking-tight text-ez-navy sm:text-7xl"
          >
            404
          </p>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-16 rounded-full bg-ez-primary"
          />

          <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-ez-navy sm:text-3xl">
            Trang bạn tìm kiếm không tồn tại
          </h1>
          <p className="mx-auto mt-3.5 max-w-lg text-base leading-relaxed text-text-secondary">
            Đường dẫn có thể đã thay đổi hoặc nhập chưa chính xác. Mời bạn quay
            về trang chủ hoặc khám phá hệ sinh thái làm sạch tự động của{" "}
            {brand.brandName}.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary sm:text-base"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4.5 w-4.5"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              <span>Quay về trang chủ</span>
            </Link>

            <Link
              href="/#lien-he"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-subtle bg-white px-6 text-sm font-semibold text-ez-navy transition-colors hover:border-ez-primary hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary sm:text-base"
            >
              <span>Liên hệ {brand.brandName}</span>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-border-subtle pt-6 text-sm font-medium text-text-secondary">
            <Link
              href="/#he-sinh-thai"
              className="transition-colors hover:text-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
            >
              Hệ sinh thái {brand.brandName}
            </Link>
            <a
              href={brand.carWashBranch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
            >
              <span>{brand.carWashBranch.name}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
            <a
              href={contactLinks.telHref}
              className="transition-colors hover:text-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
            >
              Hotline {brand.contact.hotlineDisplay}
            </a>
          </div>
        </section>
      </main>
      <Footer brand={brand} />
    </>
  );
}
