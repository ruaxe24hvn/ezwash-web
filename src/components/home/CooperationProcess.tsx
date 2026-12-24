"use client";

import { useState } from "react";

interface ProcessStepItem {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: readonly string[];
  outcome: string;
}

const PROCESS_STEPS: readonly ProcessStepItem[] = [
  {
    step: "01",
    title: "Đánh giá điểm bán & Bài toán kinh tế",
    subtitle: "Khảo sát thực địa & hoạch định hiệu quả đầu tư",
    description:
      "Đội ngũ EZ Wash cùng nhà đầu tư phân tích vị trí, lưu lượng cư dân, luồng phương tiện và khả năng khai thác 24/7 để chọn đúng mô hình Rửa xe 24h hoặc Hệ thống Giặt sấy tự động EZ Wash.",
    deliverables: [
      "Khảo sát tiềm năng khu vực và nhu cầu thực tế quanh điểm bán",
      "Đề xuất quy mô mặt bằng và cơ cấu dịch vụ phù hợp ngân sách",
      "Dự toán chi phí đầu tư, định mức vận hành và kịch bản hoàn vốn",
    ],
    outcome: "Xác định rõ phương án kinh doanh khả thi trước khi triển khai đầu tư.",
  },
  {
    step: "02",
    title: "Thiết kế mô hình & Hệ thống điều khiển",
    subtitle: "Tối ưu trải nghiệm tự phục vụ & kiểm soát dòng tiền",
    description:
      "Thiết kế bố trí khoang rửa, khu vực giặt sấy, luồng xe ra vào thoáng gọn và cấu hình nền tảng quản lý, kích hoạt tự động theo gói thời gian để giảm tối đa sự phụ thuộc vào nhân công.",
    deliverables: [
      "Sơ đồ mặt bằng khoang dịch vụ và lối di chuyển dễ quan sát",
      "Cấu hình quy trình tự phục vụ rõ ràng cho khách ô tô, xe máy và hộ gia đình",
      "Thiết lập hệ thống quản lý, điều khiển và đối soát doanh thu từng lượt",
    ],
    outcome: "Có bản thiết kế đồng bộ, vận hành trơn tru cả giờ cao điểm lẫn ban đêm.",
  },
  {
    step: "03",
    title: "Lắp đặt, đồng bộ & Cung ứng hóa chất",
    subtitle: "Triển khai trọn gói & bàn giao quy trình chuẩn",
    description:
      "Thực hiện lắp đặt, đồng bộ nền tảng điều khiển 24/7 và thiết lập định mức sử dụng cho dòng tẩy rửa, nước rửa xe, nước giặt chuyên dụng EZ Wash nhằm giữ chất lượng làm sạch ổn định và kiểm soát chi phí.",
    deliverables: [
      "Lắp đặt thiết bị và kiểm tra chạy thử đồng bộ toàn hệ thống",
      "Bàn giao bảng hướng dẫn định mức nước rửa, nước giặt theo từng lượt",
      "Chuyển giao cách theo dõi trạng thái vận hành và báo cáo từ xa",
    ],
    outcome: "Điểm bán sẵn sàng đón khách ngay với chi phí tiêu hao minh bạch.",
  },
  {
    step: "04",
    title: "Khai trương, quản trị doanh thu & Mở rộng",
    subtitle: "Đồng hành sau khai trương & sẵn sàng nhân bản chuỗi",
    description:
      "EZ Wash đồng hành cùng điểm bán theo dõi dữ liệu vận hành thực tế, tối ưu khung giờ thấp điểm – cao điểm và chuẩn hóa hồ sơ mô hình để nhà đầu tư thuận lợi mở rộng thêm điểm mới.",
    deliverables: [
      "Hỗ trợ vận hành giai đoạn đầu và xử lý nhanh các tình huống thực tế",
      "Rà soát định kỳ doanh thu, tần suất lượt dùng và tiêu hao hóa chất",
      "Đóng gói tiêu chuẩn trải nghiệm để nhân bản điểm mới hiệu quả",
    ],
    outcome: "Duy trì dòng tiền ổn định và nền tảng vững chắc cho chiến lược mở chuỗi.",
  },
];

export default function CooperationProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div
        role="tablist"
        aria-label="Các bước quy trình hợp tác EZ Wash"
        className="flex flex-col gap-3 lg:col-span-5"
      >
        {PROCESS_STEPS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.step}
              id={`process-tab-${item.step}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`process-panel-${item.step}`}
              onClick={() => setActiveIndex(index)}
              className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary sm:p-5 ${
                isActive
                  ? "border-ez-primary bg-ez-ice/70 text-ez-navy shadow-sm"
                  : "border-border-subtle bg-white text-ez-navy hover:border-ez-sky hover:bg-surface-muted"
              }`}
            >
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                  isActive
                    ? "bg-ez-navy text-white"
                    : "bg-surface-muted text-ez-primary-dark group-hover:bg-ez-ice"
                }`}
              >
                {item.step}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                  Bước {item.step}
                </span>
                <span className="mt-1 block text-base font-bold leading-snug text-ez-navy">
                  {item.title}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-text-secondary">
                  {item.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <div
          id={`process-panel-${currentStep.step}`}
          role="tabpanel"
          aria-labelledby={`process-tab-${currentStep.step}`}
          className="flex h-full flex-col justify-between rounded-3xl border border-ez-ice bg-surface-muted p-6 shadow-sm sm:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-ez-navy px-3.5 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                Bước {currentStep.step} / 04
              </span>
              <span className="text-xs font-medium text-text-secondary">
                Quy trình triển khai EZ Wash
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ez-navy sm:text-[26px]">
              {currentStep.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {currentStep.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-bold tracking-wider text-ez-primary-dark uppercase">
                Hạng mục chính
              </h4>
              <ul className="mt-3 space-y-3">
                {currentStep.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-3 rounded-xl border border-border-subtle bg-white p-3.5 text-sm leading-relaxed text-ez-navy"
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
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-ez-sky/60 bg-white px-4 py-3.5">
              <p className="text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                Kết quả đầu ra
              </p>
              <p className="mt-1 text-sm font-medium text-ez-navy">
                {currentStep.outcome}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href="#lien-he"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ez-primary px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-ez-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
              >
                <span>Nhận tư vấn cho bước này</span>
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

              <div className="flex items-center gap-2">
                {PROCESS_STEPS.map((dot, idx) => (
                  <button
                    key={dot.step}
                    type="button"
                    aria-label={`Chuyển đến Bước ${dot.step}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-2.5 rounded-full transition-all before:absolute before:-inset-2 before:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary ${
                      idx === activeIndex
                        ? "w-7 bg-ez-primary"
                        : "w-2.5 bg-ez-sky/70 hover:bg-ez-primary/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
