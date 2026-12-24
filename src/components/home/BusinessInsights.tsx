"use client";

import { useEffect, useState } from "react";

const CATEGORIES = [
  "Tất cả",
  "Vận hành",
  "Kinh doanh",
  "Hiệu quả kinh tế",
] as const;

type InsightCategory = (typeof CATEGORIES)[number];
type ArticleCategory = Exclude<InsightCategory, "Tất cả">;

interface InsightArticle {
  id: string;
  category: ArticleCategory;
  title: string;
  readTime: string;
  excerpt: string;
  summaryParagraphs: readonly string[];
  keyPoints: readonly string[];
}

const ARTICLES: readonly InsightArticle[] = [
  {
    id: "tu-dong-hoa-van-hanh",
    category: "Vận hành",
    title:
      "Tự động hóa vận hành: Cách giảm phụ thuộc nhân công cho điểm Rửa xe 24h và Giặt sấy.",
    readTime: "4 phút đọc",
    excerpt:
      "Ứng dụng cơ chế tự phục vụ và nền tảng điều khiển thông minh giúp điểm bán duy trì hoạt động xuyên suốt ngày đêm mà không phát sinh gánh nặng ca trực.",
    summaryParagraphs: [
      "Chi phí nhân sự và sự thiếu ổn định trong ca trực là rào cản lớn khiến nhiều mô hình rửa xe và giặt sấy khó mở rộng khung giờ phục vụ. Khi chuẩn hóa quy trình tự phục vụ kết hợp hệ thống kích hoạt tự động theo gói thời gian, khách hàng có thể chủ động thao tác nhanh gọn ở mọi khung giờ.",
      "Với EZ Wash, nhà đầu tư quản lý trạng thái vận hành từ xa, giảm thất thoát tiền mặt và chỉ cần bố trí nhân sự hỗ trợ tối giản cho các công việc vệ sinh mặt bằng, kiểm tra hóa chất định kỳ.",
    ],
    keyPoints: [
      "Vận hành liên tục 24/7, khai thác tốt cả nhu cầu ban đêm và sáng sớm.",
      "Quy trình hướng dẫn trực quan giúp khách tự phục vụ nhanh, ít phải chờ đợi.",
      "Theo dõi trạng thái điểm bán từ xa, giảm phụ thuộc vào nhân sự túc trực.",
    ],
  },
  {
    id: "quan-tri-dinh-muc-hoa-chat",
    category: "Hiệu quả kinh tế",
    title:
      "Quản trị định mức nước rửa, nước giặt và tối ưu chi phí trên từng lượt dịch vụ.",
    readTime: "5 phút đọc",
    excerpt:
      "Kiểm soát tỷ lệ pha và tiêu hao dung dịch tẩy rửa, nước rửa xe, nước giặt là yếu tố trực tiếp bảo vệ biên lợi nhuận khi lưu lượng khách tăng trưởng.",
    summaryParagraphs: [
      "Nhiều điểm kinh doanh chỉ tập trung vào doanh thu đầu vào mà bỏ qua độ lệch tiêu hao hóa chất mỗi ngày. Sử dụng dung dịch không ổn định hoặc pha thủ công không đúng định mức dễ làm chi phí trên từng lượt đội lên đáng kể, đồng thời ảnh hưởng trải nghiệm làm sạch.",
      "Hệ sinh thái EZ Wash cung cấp đồng bộ dòng tẩy rửa chuyên dụng, nước rửa xe làm sạch nhanh – giữ bóng lâu và nước giặt, nước xả tối ưu định mức, giúp nhà đầu tư dự đoán chính xác chi phí biến đổi cho từng gói dịch vụ.",
    ],
    keyPoints: [
      "Thiết lập định mức rõ ràng theo từng gói rửa và từng chu trình giặt sấy.",
      "Chất lượng làm sạch ổn định giúp nâng tỷ lệ khách quay lại định kỳ.",
      "Dễ dàng đối soát lượng tiêu hao thực tế với số lượt giao dịch phát sinh.",
    ],
  },
  {
    id: "nhan-ban-mang-luoi-rua-xe-24h",
    category: "Kinh doanh",
    title:
      "Nhân bản mạng lưới điểm Rửa xe 24h hiệu quả nhờ nền tảng quản lý tập trung.",
    readTime: "5 phút đọc",
    excerpt:
      "Từ điểm đầu tiên đến chuỗi nhiều điểm bán, sự đồng bộ về quản trị số và trải nghiệm khách hàng giúp nhà đầu tư mở rộng mà không bị quá tải điều hành.",
    summaryParagraphs: [
      "Thách thức lớn nhất khi nhân bản mô hình từ 1 điểm lên nhiều điểm là giữ cho doanh thu minh bạch và chất lượng phục vụ đồng đều. Nếu mỗi điểm vận hành theo một cách riêng lẻ, người quản lý rất khó đánh giá hiệu suất thực tế để quyết định tái đầu tư.",
      "Nhờ nền tảng quản lý & điều khiển tập trung của Rửa xe 24h thuộc hệ sinh thái EZ Wash, toàn bộ dữ liệu lượt dùng, đối soát doanh thu và tình trạng vận hành được chuẩn hóa — rút ngắn thời gian triển khai điểm mới và gia tăng hiệu quả chuỗi.",
    ],
    keyPoints: [
      "Đối soát doanh thu minh bạch theo từng lượt trên cùng một nền tảng quản trị.",
      "Chuẩn hóa bố trí khoang rửa và trải nghiệm khách hàng giữa các điểm.",
      "Sở hữu dữ liệu thực tế để chọn vị trí mở rộng chính xác hơn.",
    ],
  },
];

export default function BusinessInsights() {
  const [activeCategory, setActiveCategory] =
    useState<InsightCategory>("Tất cả");
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    null
  );

  const filteredArticles =
    activeCategory === "Tất cả"
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === activeCategory);

  const selectedArticle =
    selectedArticleId !== null
      ? (ARTICLES.find((article) => article.id === selectedArticleId) ?? null)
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
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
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
                  : "border-border-subtle bg-white text-text-secondary hover:border-ez-sky hover:bg-ez-ice/60 hover:text-ez-navy"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticleId(article.id)}
            className="group flex h-full cursor-pointer flex-col justify-between rounded-3xl border border-border-subtle bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-ez-primary/70 hover:shadow-md"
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

      {selectedArticle ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ez-navy-deep/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedArticleId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="insight-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-ez-ice bg-white p-6 shadow-2xl sm:p-8"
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
              {selectedArticle.summaryParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-ez-ice bg-surface-muted p-5">
              <h4 className="text-xs font-bold tracking-wider text-ez-primary-dark uppercase">
                Điểm rút ra chính
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedArticle.keyPoints.map((point) => (
                  <li
                    key={point}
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
