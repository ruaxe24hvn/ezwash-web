export const SITE_CONFIG = {
  brandName: "EZ Wash",
  legalName: "Công ty TNHH EZ Wash",
  taxId: "0319797485",
  slogan: "CLEAN FAST. SHINE LAST.",
  copyrightYear: 2026,
  description:
    "EZ Wash — Hệ sinh thái vệ sinh thông minh: Rửa xe 24h tự động, Hệ thống Giặt sấy tự động và Giải pháp Tẩy rửa chuyên dụng. CLEAN FAST. SHINE LAST.",
  carWashBranch: {
    name: "Rửa xe 24h",
    url: "https://www.ruaxe24h.vn?utm_source=ezwash&utm_medium=referral",
  },
  contact: {
    hotlineDisplay: "0818.050.721",
    hotlineRaw: "0818050721",
    telHref: "tel:0818050721",
    zaloHref: "https://zalo.me/0818050721",
    email: "info@ezwash.vn",
    emailHref: "mailto:info@ezwash.vn",
    googleMapsUrl: "https://maps.app.goo.gl/xaEWENpeZ6WdvzGW8",
  },
  images: {
    logo: "DÁN_URL_LOGO_CLOUDINARY_VÀO_ĐÂY",
    stationHero: "DÁN_URL_ẢNH_TRẠM_RỬA_XE_VÀO_ĐÂY",
    bayFeature: "DÁN_URL_ẢNH_KHOANG_DỊCH_VỤ_VÀO_ĐÂY",
  },
  navLinks: [
    { label: "Hệ sinh thái", href: "#he-sinh-thai" },
    { label: "Hiệu quả", href: "#hieu-qua" },
    { label: "Quy trình", href: "#quy-trinh" },
    { label: "Góc kinh doanh", href: "#goc-kinh-doanh" },
    { label: "Liên hệ", href: "#lien-he" },
  ],
  ecosystemItems: [
    {
      name: "Rửa xe 24h",
      description: "Trạm rửa xe tự động vận hành liên tục 24/7",
      href: "https://www.ruaxe24h.vn?utm_source=ezwash&utm_medium=referral",
      external: true,
    },
    {
      name: "Hệ thống Giặt sấy tự động",
      description: "Giặt sấy nhanh, sạch sâu, tiện lợi chuẩn hiện đại",
      href: "#he-sinh-thai",
      external: false,
    },
    {
      name: "Tẩy rửa - Nước rửa & Nước giặt",
      description: "Dòng hóa chất vệ sinh chuyên dụng EZ Wash",
      href: "#he-sinh-thai",
      external: false,
    },
  ],
  socials: [
    {
      id: "facebook",
      name: "Facebook EZ Wash",
      label: "Facebook",
      href: "https://www.facebook.com/ezwash.vn",
    },
    {
      id: "tiktok",
      name: "TikTok EZ Wash",
      label: "TikTok",
      href: "https://www.tiktok.com/@ezwash.vn",
    },
    {
      id: "youtube",
      name: "YouTube EZ Wash",
      label: "YouTube",
      href: "https://www.youtube.com/@ezwashvn",
    },
  ],
} as const;

export function isValidImageUrl(url: string): boolean {
  return /^https?:\/\/.+/.test(url) || url.startsWith("/");
}
