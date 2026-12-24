export const SITE_CONFIG = {
  brandName: "EZ Wash",
  legalName: "Công ty TNHH EZ Wash",
  taxId: "0319797485",
  slogan: "CLEAN FAST. SHINE LAST.",
  siteUrl: "https://ezwash.vn",
  copyrightYear: 2026,
  description:
    "EZ Wash — Hệ sinh thái vệ sinh thông minh: Rửa xe 24h tự động, Hệ thống Giặt sấy tự động và Giải pháp Tẩy rửa chuyên dụng. CLEAN FAST. SHINE LAST.",
  carWashBranch: {
    name: "Rửa xe 24h",
    url: "https://www.ruaxe24h.vn?utm_source=ezwash&utm_medium=referral",
  },
  sameAs: ["https://www.ruaxe24h.vn"],
  contact: {
    hotlineDisplay: "0818.050.721",
    hotlineRaw: "0818050721",
    telephoneE164: "+84818050721",
    telHref: "tel:0818050721",
    zaloHref: "https://zalo.me/0818050721",
    email: "info@ezwash.vn",
    emailHref: "mailto:info@ezwash.vn",
    googleMapsUrl: "https://maps.app.goo.gl/xaEWENpeZ6WdvzGW8",
  },
  images: {
    logo: "https://res.cloudinary.com/q9yzdhcf/image/upload/v1798145134/Code_Generated_Image.png",
    stationHero:
      "https://res.cloudinary.com/q9yzdhcf/image/upload/v1798146311/1792942293317_198683627814251173_5396447363095889792_79da5f489b7f22115bd36a5241ada802.jpg",
    bayFeature:
      "https://res.cloudinary.com/q9yzdhcf/image/upload/v1798146447/%E1%BA%A2nh_ti%E1%BB%87m_r%E1%BB%ADa_xe_24h_25_Dec_2026_4.06_am.png",
  },
  navLinks: [
    { label: "Hệ sinh thái", href: "/#he-sinh-thai" },
    { label: "Hiệu quả", href: "/#hieu-qua" },
    { label: "Quy trình", href: "/#quy-trinh" },
    { label: "Góc kinh doanh", href: "/#goc-kinh-doanh" },
    { label: "Liên hệ", href: "/#lien-he" },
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
      href: "/#he-sinh-thai",
      external: false,
    },
    {
      name: "Tẩy rửa - Nước rửa & Nước giặt",
      description: "Dòng hóa chất vệ sinh chuyên dụng EZ Wash",
      href: "/#he-sinh-thai",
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
