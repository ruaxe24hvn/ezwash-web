"use client";

import { useEffect, useState } from "react";
import type { InsightArticle } from "@/lib/content-schema";
import { DEFAULT_SITE_CONTENT } from "@/lib/default-content";

interface BusinessInsightsProps {
  categories?: readonly string[];
  articles?: readonly InsightArticle[];
}

export default function BusinessInsights({
  categories = DEFAULT_SITE_CONTENT.insights.categories,
  articles = DEFAULT_SITE_CONTENT.insights.articles,
}: BusinessInsightsProps) {
  const uniqueCategories = Array.from(
    new Set(
      categories
        .map((c) => c.trim())
        .filter((c) => c.length > 0 && c !== "Tất cả")
    )
  );
  const filterTabs = ["Tất cả", ...uniqueCategories];

  const [activeCategory, setActiveCategory] = useState<string>("Tất cả");
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    null
  );

  const effectiveCategory = filterTabs.includes(activeCategory)
    ? activeCategory
    : "Tất cả";

  const filteredArticles =
    effectiveCategory === "Tất cả"
      ? articles
      : articles.filter((article) => article.category === effectiveCategory);

  const selectedArticle =
    selectedArticleId !== null
      ? (articles.find((article) => article.id === selectedArticleId) ?? null)
      : null;

  useEffect(() => {
    if (!selectedArticle) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedArticleId(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Lọc bài viết theo chủ đề"
        className="flex flex-wrap gap-2"
      >
        {filterTabs.map((category) => {
          const isActive = category === effectiveCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary ${
                isActive
                  ? "border-ez-navy bg-ez-navy text-white shadow-sm"
                  : "border-white/80 bg-white/75 text-text-secondary backdrop-blur-md hover:border-ez-primary/40 hover:bg-white hover:text-ez-navy"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredArticles.length === 0 ? (
        <div className="water-glass mt-8 rounded-3xl p-10 text-center text-sm text-text-secondary">
          Chưa có bài viết nào trong chủ đề này.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticleId(article.id)}
              className="water-glass group flex h-full cursor-pointer flex-col justify-between rounded-3xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-ez-ice px-3 py-1 text-xs font-semibold text-ez-primary-dark">
                    {article.category}
                  </span>
                  <span className="text-xs font-medium text-text-secondary">
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-ez-navy transition-colors group-hover:text-ez-primary-dark">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedArticleId(article.id);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ez-primary-dark transition-colors hover:text-ez-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  <span>Đọc tóm tắt</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedArticle ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ez-navy-deep/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedArticleId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="insight-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/80 bg-white/95 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex rounded-full bg-ez-ice px-3 py-1 text-xs font-semibold text-ez-primary-dark">
                  {selectedArticle.category}
                </span>
                <span className="text-xs font-medium text-text-secondary">
                  {selectedArticle.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticleId(null)}
                aria-label="Đóng tóm tắt bài viết"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle text-ez-navy transition-colors hover:bg-ez-ice/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4.5 w-4.5"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <h3
              id="insight-modal-title"
              className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-ez-navy"
            >
              {selectedArticle.title}
            </h3>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-text-secondary">
              {selectedArticle.summaryParagraphs.map((paragraph, idx) => (
                <p key={`${selectedArticle.id}-p-${idx}`}>{paragraph}</p>
              ))}
            </div>

            {selectedArticle.keyPoints.length > 0 ? (
              <div className="mt-6 rounded-2xl border border-ez-ice bg-surface-muted p-5">
                <h4 className="text-xs font-bold tracking-wider text-ez-primary-dark uppercase">
                  Điểm rút ra chính
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedArticle.keyPoints.map((point, idx) => (
                    <li
                      key={`${selectedArticle.id}-kp-${idx}`}
                      className="flex items-start gap-2.5 text-sm font-medium text-ez-navy"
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
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-5">
              <button
                type="button"
                onClick={() => setSelectedArticleId(null)}
                className="inline-flex h-11 items-center justify-center rounded-full border border-border-subtle bg-white px-5 text-sm font-semibold text-ez-navy transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
              >
                Đóng
              </button>
              <a
                href="#lien-he"
                onClick={() => setSelectedArticleId(null)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
              >
                <span>Trao đổi cùng EZ Wash</span>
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
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
