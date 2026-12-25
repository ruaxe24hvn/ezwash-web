import type { SectionId } from "@/lib/content-schema";

export type SlideId =
  | "hero"
  | "ecosystem-main"
  | "ecosystem-cards"
  | "efficiency"
  | "process"
  | "insights"
  | "contact-brand";

export interface SlideDefinition {
  id: SlideId;
  number: string;
  shortTitle: string;
  title: string;
  description: string;
  sectionId: SectionId;
  theme: "dark" | "light" | "light-alt";
}

export const SLIDE_DEFINITIONS: readonly SlideDefinition[] = [
  {
    id: "hero",
    number: "01",
    shortTitle: "Trang bìa",
    title: "Trang bìa (Hero)",
    description: "Thông điệp chính, nút kêu gọi hành động, số liệu nổi bật và ảnh trạm rửa xe chủ lực.",
    sectionId: "hero",
    theme: "dark",
  },
  {
    id: "ecosystem-main",
    number: "02",
    shortTitle: "Rửa xe 24h",
    title: "Hệ sinh thái: Rửa xe 24h",
    description: "Tiêu đề khối hệ sinh thái và thẻ chủ lực Rửa xe 24h cùng các tab tính năng.",
    sectionId: "ecosystem",
    theme: "light",
  },
  {
    id: "ecosystem-cards",
    number: "03",
    shortTitle: "Giặt sấy & Tẩy rửa",
    title: "Hệ sinh thái: Giặt sấy & Tẩy rửa",
    description: "Các thẻ mảng kinh doanh bổ trợ: Hệ thống Giặt sấy tự động và sản phẩm hóa chất.",
    sectionId: "ecosystem",
    theme: "light",
  },
  {
    id: "efficiency",
    number: "04",
    shortTitle: "Hiệu quả kinh tế",
    title: "Hiệu quả vận hành & Kinh tế",
    description: "Hình ảnh khoang rửa tiêu chuẩn và 4 trụ cột hiệu quả vận hành.",
    sectionId: "efficiency",
    theme: "light-alt",
  },
  {
    id: "process",
    number: "05",
    shortTitle: "Quy trình hợp tác",
    title: "Quy trình hợp tác",
    description: "Các bước đồng hành từ khảo sát điểm bán đến nhân bản chuỗi.",
    sectionId: "process",
    theme: "light",
  },
  {
    id: "insights",
    number: "06",
    shortTitle: "Góc kinh doanh",
    title: "Góc kinh doanh & Vận hành",
    description: "Chủ đề lọc bài viết và nội dung tóm tắt các bài viết thực tiễn.",
    sectionId: "insights",
    theme: "light-alt",
  },
  {
    id: "contact-brand",
    number: "07",
    shortTitle: "Liên hệ & Thương hiệu",
    title: "Liên hệ & Thông tin doanh nghiệp",
    description: "Khối liên hệ, biểu mẫu tư vấn, thông tin pháp lý, logo, menu và mạng xã hội.",
    sectionId: "contact",
    theme: "dark",
  },
] as const;

export type SelectionTarget =
  | { kind: "slide"; slideId: SlideId }
  // Slide 01: Hero
  | { kind: "hero-badge" }
  | { kind: "hero-headline" }
  | { kind: "hero-subheadline" }
  | { kind: "hero-primary-cta" }
  | { kind: "hero-secondary-cta" }
  | { kind: "hero-metric"; index: number }
  | { kind: "hero-image" }
  | { kind: "hero-feature-card" }
  // Slide 02: Ecosystem Main
  | { kind: "eco-header" }
  | { kind: "eco-main-header" }
  | { kind: "eco-main-cta" }
  | { kind: "eco-main-tab"; index: number }
  // Slide 03: Ecosystem Secondary Cards
  | { kind: "eco-card"; index: number }
  // Slide 04: Efficiency
  | { kind: "eff-header" }
  | { kind: "eff-image" }
  | { kind: "eff-pillar"; index: number }
  // Slide 05: Process
  | { kind: "proc-header" }
  | { kind: "proc-step"; index: number }
  | { kind: "proc-cta" }
  // Slide 06: Insights
  | { kind: "ins-header" }
  | { kind: "ins-categories" }
  | { kind: "ins-article"; index: number }
  // Slide 07: Contact & Brand
  | { kind: "contact-header" }
  | { kind: "contact-channels" }
  | { kind: "contact-form" }
  | { kind: "brand-identity" }
  | { kind: "brand-nav" }
  | { kind: "brand-footer-ecosystem" }
  | { kind: "brand-socials" }
  | { kind: "site-seo" };

export function selectionMatches(
  a: SelectionTarget | null,
  b: SelectionTarget
): boolean {
  if (!a || a.kind !== b.kind) return false;
  if ("slideId" in a && "slideId" in b) return a.slideId === b.slideId;
  if ("index" in a && "index" in b) return a.index === b.index;
  return true;
}

export function getSelectionLabel(target: SelectionTarget): string {
  switch (target.kind) {
    case "slide":
      return "Tổng quan slide";
    case "hero-badge":
      return "Nhãn thương hiệu";
    case "hero-headline":
      return "Tiêu đề chính (H1)";
    case "hero-subheadline":
      return "Đoạn mô tả Hero";
    case "hero-primary-cta":
      return "Nút hành động chính";
    case "hero-secondary-cta":
      return "Nút hành động phụ";
    case "hero-metric":
      return `Thẻ chỉ số #${target.index + 1}`;
    case "hero-image":
      return "Ảnh bìa Hero";
    case "hero-feature-card":
      return "Thẻ mô hình chủ lực";
    case "eco-header":
      return "Tiêu đề Hệ sinh thái";
    case "eco-main-header":
      return "Tiêu đề thẻ Rửa xe 24h";
    case "eco-main-cta":
      return "Nút liên kết Rửa xe 24h";
    case "eco-main-tab":
      return `Tab Rửa xe 24h #${target.index + 1}`;
    case "eco-card":
      return `Thẻ mảng dịch vụ #${target.index + 1}`;
    case "eff-header":
      return "Tiêu đề Hiệu quả vận hành";
    case "eff-image":
      return "Ảnh khoang rửa tiêu chuẩn";
    case "eff-pillar":
      return `Trụ cột #${target.index + 1}`;
    case "proc-header":
      return "Tiêu đề Quy trình hợp tác";
    case "proc-step":
      return `Bước quy trình #${target.index + 1}`;
    case "proc-cta":
      return "Nút & nhãn khung chi tiết";
    case "ins-header":
      return "Tiêu đề Góc kinh doanh";
    case "ins-categories":
      return "Danh mục chủ đề lọc";
    case "ins-article":
      return `Bài viết #${target.index + 1}`;
    case "contact-header":
      return "Tiêu đề khối Liên hệ";
    case "contact-channels":
      return "Kênh Hotline / Zalo / Email / Bản đồ";
    case "contact-form":
      return "Biểu mẫu đăng ký tư vấn";
    case "brand-identity":
      return "Logo, pháp lý & slogan";
    case "brand-nav":
      return "Menu điều hướng Header";
    case "brand-footer-ecosystem":
      return "Khối Hệ sinh thái Footer";
    case "brand-socials":
      return "Liên kết mạng xã hội";
    case "site-seo":
      return "Tiêu đề trang & Favicon";
  }
}

export function createUid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}
