import Image from "next/image";
import BusinessInsights from "@/components/home/BusinessInsights";
import CarWashTabs from "@/components/home/CarWashTabs";
import ContactForm from "@/components/home/ContactForm";
import CooperationProcess from "@/components/home/CooperationProcess";
import { SITE_CONFIG } from "@/lib/site-config";

const BAY_FEATURE_IMAGE_SRC = decodeURI(SITE_CONFIG.images.bayFeature);

const HERO_METRICS = [
  {
    value: "3 mảng",
    label: "Rửa xe · Giặt sấy · Tẩy rửa",
  },
  {
    value: "24/7",
    label: "Vận hành tự động",
  },
  {
    value: "Quản trị số",
    label: "Điều khiển & kiểm soát",
  },
] as const;

const LAUNDRY_BENEFITS = [
  "Tự động thu tiền và vận hành xuyên suốt 24/7",
  "Phù hợp khu dân cư, chung cư và trục đường đông đúc",
  "Tối thiểu nhân công, dễ dàng theo dõi dòng tiền hàng ngày",
] as const;

const CHEMICAL_BENEFITS = [
  "Nước rửa xe làm sạch nhanh, giữ bóng bền lâu",
  "Nước giặt, nước xả tối ưu định mức từng lượt dùng",
  "Phù hợp cả điểm kinh doanh dịch vụ lẫn hộ gia đình",
] as const;

const EFFICIENCY_PILLARS = [
  {
    number: "01",
    title: "Quản lý & điều khiển tập trung",
    description:
      "Theo dõi trạng thái vận hành, kích hoạt gói dịch vụ và đối soát doanh thu theo từng lượt trên cùng một nền tảng quản trị minh bạch.",
  },
  {
    number: "02",
    title: "Khai thác doanh thu 24/7",
    description:
      "Mô hình tự phục vụ đón trọn lưu lượng giờ cao điểm lẫn khung giờ tối, đêm muộn và sáng sớm mà không tăng áp lực ca trực nhân sự.",
  },
  {
    number: "03",
    title: "Tối ưu chi phí trên từng lượt",
    description:
      "Chủ động nguồn nước rửa, nước giặt và dung dịch tẩy rửa chuyên dụng EZ Wash theo định mức rõ ràng, bảo vệ biên lợi nhuận bền vững.",
  },
  {
    number: "04",
    title: "Kinh nghiệm từ điểm thực tế",
    description:
      "Quy trình bố trí mặt bằng, hướng dẫn khách hàng và vận hành được đúc kết từ thực tiễn để nhà đầu tư rút ngắn thời gian triển khai điểm mới.",
  },
] as const;

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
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

function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function DarkWaterOrbs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="water-orb-dark-primary absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full blur-3xl lg:h-[580px] lg:w-[580px]" />
      <div className="water-orb-dark-sky absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full blur-3xl lg:h-[520px] lg:w-[520px]" />
      <div className="water-orb-dark-sky absolute top-1/3 right-[18%] h-[260px] w-[260px] rounded-full opacity-60 blur-2xl" />
    </div>
  );
}

function LightWaterOrbs({
  variant = "default",
}: {
  variant?: "default" | "alt";
}) {
  if (variant === "alt") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="water-orb-light-ice absolute -top-24 -left-20 h-[400px] w-[620px] rounded-full blur-3xl" />
        <div className="water-orb-light-sky absolute -bottom-24 -right-20 h-[420px] w-[640px] rounded-full blur-3xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="water-orb-light-sky absolute -top-24 -right-20 h-[420px] w-[640px] rounded-full blur-3xl" />
      <div className="water-orb-light-ice absolute -bottom-28 -left-20 h-[400px] w-[620px] rounded-full blur-3xl" />
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1 bg-background text-foreground">
      {/* 1. Hero Section */}
      <section className="water-bg-dark text-white">
        <DarkWaterOrbs />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-ez-ice backdrop-blur-md sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-ez-sky" />
                <span>
                  {SITE_CONFIG.legalName} · Clean Fast. Shine Last.
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Hệ sinh thái làm sạch tự động 24/7 tối ưu hiệu quả kinh doanh
              </h1>

              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-white/85 sm:text-lg">
                EZ Wash phát triển đồng bộ nền tảng vận hành thông minh từ Rửa
                xe 24h, hệ thống Giặt sấy tự động đến các dòng Tẩy rửa, Nước rửa
                &amp; Nước giặt chuyên dụng — giúp nhà đầu tư tối giản nhân sự
                và gia tăng lợi nhuận bền vững.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_CONFIG.carWashBranch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0094E8] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,148,232,0.34)] transition-all hover:-translate-y-0.5 hover:bg-ez-primary-dark hover:shadow-[0_14px_34px_rgba(0,148,232,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky sm:text-base"
                >
                  <span>Khám phá Rửa xe 24h</span>
                  <ArrowUpRightIcon className="h-4.5 w-4.5" />
                </a>

                <a
                  href="#he-sinh-thai"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky sm:text-base"
                >
                  <span>Xem 3 mảng kinh doanh</span>
                  <ArrowRightIcon className="h-4.5 w-4.5" />
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.value}
                    className="water-glass-dark rounded-2xl px-4 py-4"
                  >
                    <dt className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      {metric.value}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-ez-ice/90 sm:text-sm">
                      {metric.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="water-glass-dark rounded-[28px] p-2.5 sm:p-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-ez-navy-deep">
                  <Image
                    src={SITE_CONFIG.images.stationHero}
                    alt="Hệ thống điểm Rửa xe 24h tự phục vụ thuộc hệ sinh thái EZ Wash"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3.5 text-ez-navy backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                      Mô hình chủ lực
                    </p>
                    <p className="text-sm font-bold text-ez-navy">
                      Hệ thống điểm Rửa xe 24h tự phục vụ
                    </p>
                  </div>

                  <a
                    href={SITE_CONFIG.carWashBranch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ez-navy px-4 text-xs font-semibold text-white transition-colors hover:bg-ez-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                  >
                    <span>Xem Rửa xe 24h</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Khối Hệ sinh thái EZ Wash */}
      <section id="he-sinh-thai" className="water-bg-light">
        <LightWaterOrbs />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              Hệ sinh thái EZ Wash
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              3 mảng kinh doanh kết nối đồng bộ, tối ưu hiệu quả dài hạn
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              Từ nền tảng Rửa xe 24h, Hệ thống Giặt sấy tự động EZ Wash đến sản
              phẩm Tẩy rửa, Nước rửa &amp; Nước giặt chuyên dụng — mọi mắt xích
              đều hướng tới trải nghiệm sạch nhanh và quản trị minh bạch.
            </p>
          </div>

          {/* Thẻ chủ lực: Rửa xe 24h */}
          <article className="water-glass mt-10 rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-ez-navy px-3.5 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                Mảng chủ lực 01
              </span>
              <span className="inline-flex items-center rounded-full border border-ez-sky/80 bg-white/90 px-3 py-1 text-xs font-semibold text-ez-primary-dark">
                Thương hiệu Rửa xe 24h
              </span>
            </div>

            <h3 className="mt-4 max-w-4xl text-2xl font-extrabold leading-snug tracking-tight text-ez-navy sm:text-3xl">
              Rửa xe 24h — Hệ thống quản lý, điều khiển &amp; mạng lưới điểm rửa
              xe
            </h3>

            <CarWashTabs carWashUrl={SITE_CONFIG.carWashBranch.url} />
          </article>

          {/* Thẻ 2 & Thẻ 3 */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
            <article className="water-glass flex flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-ez-ice px-3.5 py-1 text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                    Mảng 02
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50/90 text-ez-primary-dark">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-6 w-6"
                    >
                      <rect width="18" height="20" x="3" y="2" rx="3" />
                      <circle cx="12" cy="13" r="5" />
                      <path d="M8 6h.01" />
                      <path d="M12 6h.01" />
                      <path d="M9.5 13c1-1.5 4-1.5 5 0" />
                    </svg>
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ez-navy">
                  Hệ thống Giặt sấy tự động EZ Wash
                </h3>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  Mô hình điểm giặt sấy tự phục vụ 24/7 tại khu dân cư, chung cư
                  và trục đường đông đúc; tối thiểu nhân công, tự động thu tiền
                  và tối ưu dòng tiền hàng ngày.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {LAUNDRY_BENEFITS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ez-navy"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ez-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-border-subtle/80 pt-5">
                <a
                  href="#lien-he"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ez-primary-dark transition-colors hover:text-ez-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  <span>Nhận tư vấn mô hình Giặt sấy tự động</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </article>

            <article className="water-glass flex flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-ez-ice px-3.5 py-1 text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                    Mảng 03
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50/90 text-ez-primary-dark">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-6 w-6"
                    >
                      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                      <path d="M9.5 14.5a3 3 0 0 0 3 3" />
                    </svg>
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ez-navy">
                  Sản phẩm Tẩy rửa, Nước rửa &amp; Nước giặt
                </h3>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">
                  Cung cấp dung dịch tẩy rửa chuyên dụng, nước rửa xe làm sạch
                  nhanh – giữ bóng lâu và nước giặt, nước xả tối ưu định mức chi
                  phí trên từng lượt sử dụng cho điểm kinh doanh và gia đình.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {CHEMICAL_BENEFITS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-ez-navy"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ez-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-border-subtle/80 pt-5">
                <a
                  href="#lien-he"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ez-primary-dark transition-colors hover:text-ez-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                >
                  <span>Nhận báo giá &amp; tư vấn định mức sản phẩm</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Khối Hiệu quả vận hành & Kinh tế */}
      <section
        id="hieu-qua"
        className="water-bg-light-alt border-y border-sky-100/80"
      >
        <LightWaterOrbs variant="alt" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              Hiệu quả vận hành &amp; Kinh tế
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              4 trụ cột giúp nhà đầu tư vận hành tinh gọn và chủ động tăng
              trưởng
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              EZ Wash không chỉ dừng ở việc cung cấp từng hạng mục rời rạc, mà
              đồng bộ từ quản lý số, khai thác doanh thu đến định mức tiêu hao
              để mỗi điểm bán đạt hiệu quả kinh tế bền vững.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="water-glass rounded-3xl p-2.5 sm:p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ez-ice/40">
                  <Image
                    src={BAY_FEATURE_IMAGE_SRC}
                    alt="Khoang rửa tiêu chuẩn tại hệ thống điểm Rửa xe 24h của EZ Wash"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center gap-3 rounded-2xl bg-ez-navy px-4 py-3.5 text-white">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ez-primary text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-semibold leading-snug text-white">
                    Chuẩn hóa trải nghiệm để dễ dàng nhân bản điểm mới
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {EFFICIENCY_PILLARS.map((pillar) => (
                  <article
                    key={pillar.number}
                    className="water-glass rounded-2xl p-5 sm:p-6"
                  >
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-ez-ice px-2 text-xs font-extrabold text-ez-primary-dark">
                      {pillar.number}
                    </span>
                    <h3 className="mt-3.5 text-lg font-bold leading-snug text-ez-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {pillar.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Khối Quy trình hợp tác 4 bước tương tác */}
      <section id="quy-trinh" className="water-bg-light">
        <LightWaterOrbs />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              Quy trình hợp tác
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              4 bước đồng hành từ khảo sát điểm bán đến mở rộng chuỗi
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              Chọn từng bước bên dưới để xem chi tiết hạng mục EZ Wash cùng nhà
              đầu tư triển khai ở mỗi giai đoạn.
            </p>
          </div>

          <div className="mt-10">
            <CooperationProcess />
          </div>
        </div>
      </section>

      {/* 5. Khối Góc kinh doanh & Vận hành */}
      <section
        id="goc-kinh-doanh"
        className="water-bg-light-alt border-t border-sky-100/80"
      >
        <LightWaterOrbs variant="alt" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              Góc kinh doanh &amp; Vận hành
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              Góc nhìn thực tiễn cho mô hình Rửa xe 24h &amp; Giặt sấy tự động
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              Lọc theo chủ đề và bấm vào từng bài viết để đọc nhanh bản tóm tắt
              cùng các điểm rút ra trọng tâm.
            </p>
          </div>

          <div className="mt-8">
            <BusinessInsights />
          </div>
        </div>
      </section>

      {/* 6. Khối Liên hệ */}
      <section id="lien-he" className="water-bg-dark text-white">
        <DarkWaterOrbs />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-ez-sky uppercase">
                  Liên hệ EZ Wash
                </p>
                <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-4xl">
                  Sẵn sàng trao đổi cùng đội ngũ EZ Wash
                </h2>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-white/85 sm:text-lg">
                  Kết nối với {SITE_CONFIG.legalName} để nhận tư vấn về Rửa xe
                  24h, Hệ thống Giặt sấy tự động EZ Wash, nguồn tẩy rửa – nước
                  rửa – nước giặt hoặc phương án hợp tác mở chuỗi.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.contact.telHref}
                  className="water-glass-dark flex items-center justify-between gap-4 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ez-primary/25 text-ez-sky">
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
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ez-ice/80">
                        Hotline / Zalo
                      </p>
                      <p className="text-base font-bold text-white">
                        {SITE_CONFIG.contact.hotlineDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                </a>

                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="water-glass-dark flex items-center justify-between gap-4 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ez-primary/25 text-ez-sky">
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
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ez-ice/80">Email</p>
                      <p className="text-base font-bold text-white">
                        {SITE_CONFIG.contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                </a>

                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="water-glass-dark flex items-center justify-between gap-4 rounded-2xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ez-primary/25 text-ez-sky">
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
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ez-ice/80">
                        Bản đồ vị trí
                      </p>
                      <p className="text-base font-bold text-white">
                        Xem Google Maps
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                </a>

                <a
                  href={SITE_CONFIG.carWashBranch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="water-glass-dark flex items-center justify-between gap-4 rounded-2xl border-ez-sky/35 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ez-primary text-white">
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
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ez-ice/80">
                        Chuyên trang thương hiệu
                      </p>
                      <p className="text-base font-bold text-white">
                        Rửa xe 24h (ruaxe24h.vn)
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={SITE_CONFIG.contact.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ez-sky/50 bg-white/10 px-5 text-sm font-semibold text-ez-ice backdrop-blur-md transition-colors hover:border-ez-sky hover:bg-ez-primary/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                >
                  <span>Nhắn Zalo tư vấn trực tiếp</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                zaloHref={SITE_CONFIG.contact.zaloHref}
                hotlineDisplay={SITE_CONFIG.contact.hotlineDisplay}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
