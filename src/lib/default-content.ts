import type { SiteContent } from "@/lib/content-schema";
import { SITE_CONFIG } from "@/lib/site-config";

export interface PresetMediaAsset {
  id: string;
  label: string;
  category: string;
  url: string;
  alt: string;
}

export const PRESET_MEDIA_ASSETS: readonly PresetMediaAsset[] = [
  {
    id: "station-hero",
    label: "Toàn cảnh điểm Rửa xe 24h",
    category: "Hero",
    url: SITE_CONFIG.images.stationHero,
    alt: "Hệ thống điểm Rửa xe 24h tự phục vụ thuộc hệ sinh thái EZ Wash",
  },
  {
    id: "bay-feature",
    label: "Khoang rửa tiêu chuẩn",
    category: "Hiệu quả",
    url: SITE_CONFIG.images.bayFeature,
    alt: "Khoang rửa tiêu chuẩn tại hệ thống điểm Rửa xe 24h của EZ Wash",
  },
  {
    id: "brand-logo",
    label: "Logo EZ Wash chính thức",
    category: "Thương hiệu",
    url: SITE_CONFIG.images.logo,
    alt: "Logo hệ sinh thái EZ Wash",
  },
] as const;

export const DEFAULT_SITE_CONTENT: SiteContent = {
  layout: {
    sectionOrder: [
      "hero",
      "ecosystem",
      "efficiency",
      "process",
      "insights",
      "contact",
    ],
    hiddenSections: [],
  },
  hero: {
    badge: `${SITE_CONFIG.legalName} · Clean Fast. Shine Last.`,
    headline: "Hệ sinh thái làm sạch tự động 24/7 tối ưu hiệu quả kinh doanh",
    subheadline:
      "EZ Wash phát triển đồng bộ nền tảng vận hành thông minh từ Rửa xe 24h, hệ thống Giặt sấy tự động đến các dòng Tẩy rửa, Nước rửa & Nước giặt chuyên dụng — giúp nhà đầu tư tối giản nhân sự và gia tăng lợi nhuận bền vững.",
    primaryCta: {
      label: "Khám phá Rửa xe 24h",
      href: SITE_CONFIG.carWashBranch.url,
      external: true,
    },
    secondaryCta: {
      label: "Xem 3 mảng kinh doanh",
      href: "#he-sinh-thai",
      external: false,
    },
    metrics: [
      {
        id: "metric-1",
        value: "3 mảng",
        label: "Rửa xe · Giặt sấy · Tẩy rửa",
      },
      {
        id: "metric-2",
        value: "24/7",
        label: "Vận hành tự động",
      },
      {
        id: "metric-3",
        value: "Quản trị số",
        label: "Điều khiển & kiểm soát",
      },
    ],
    heroImage: SITE_CONFIG.images.stationHero,
    heroImageAlt:
      "Hệ thống điểm Rửa xe 24h tự phục vụ thuộc hệ sinh thái EZ Wash",
    featureCardEyebrow: "Mô hình chủ lực",
    featureCardTitle: "Hệ thống điểm Rửa xe 24h tự phục vụ",
    featureCardCtaLabel: "Xem Rửa xe 24h",
    featureCardCtaHref: SITE_CONFIG.carWashBranch.url,
  },
  ecosystem: {
    eyebrow: "Hệ sinh thái EZ Wash",
    headline: "3 mảng kinh doanh kết nối đồng bộ, tối ưu hiệu quả dài hạn",
    description:
      "Từ nền tảng Rửa xe 24h, Hệ thống Giặt sấy tự động EZ Wash đến sản phẩm Tẩy rửa, Nước rửa & Nước giặt chuyên dụng — mọi mắt xích đều hướng tới trải nghiệm sạch nhanh và quản trị minh bạch.",
    mainCard: {
      badgePrimary: "Mảng chủ lực 01",
      badgeSecondary: "Thương hiệu Rửa xe 24h",
      title:
        "Rửa xe 24h — Hệ thống quản lý, điều khiển & mạng lưới điểm rửa xe",
      ctaLabel: "Tìm hiểu Rửa xe 24h",
      ctaUrl: SITE_CONFIG.carWashBranch.url,
      ctaNote: "Mở trang thông tin chuyên biệt của Rửa xe 24h (ruaxe24h.vn)",
      tabs: [
        {
          id: "control",
          label: "Quản lý & Điều khiển",
          body: "Kích hoạt rửa tự động theo gói thời gian, đối soát doanh thu minh bạch theo từng lượt, theo dõi trạng thái vận hành từ xa và giảm thất thoát tiền mặt.",
          highlights: [
            "Kích hoạt theo gói thời gian",
            "Đối soát minh bạch từng lượt",
            "Giám sát từ xa, giảm thất thoát",
          ],
        },
        {
          id: "network",
          label: "Hệ thống điểm rửa xe",
          body: "Chuẩn hóa quy trình đón khách tự phục vụ nhanh gọn cho ô tô và xe máy, tối ưu lưu lượng giờ cao điểm lẫn khung giờ đêm.",
          highlights: [
            "Phục vụ ô tô & xe máy",
            "Quy trình tự phục vụ nhanh gọn",
            "Tối ưu giờ cao điểm & khung đêm",
          ],
        },
      ],
    },
    secondaryCards: [
      {
        id: "laundry",
        badge: "Mảng 02",
        icon: "laundry",
        title: "Hệ thống Giặt sấy tự động EZ Wash",
        description:
          "Mô hình điểm giặt sấy tự phục vụ 24/7 tại khu dân cư, chung cư và trục đường đông đúc; tối thiểu nhân công, tự động thu tiền và tối ưu dòng tiền hàng ngày.",
        benefits: [
          "Tự động thu tiền và vận hành xuyên suốt 24/7",
          "Phù hợp khu dân cư, chung cư và trục đường đông đúc",
          "Tối thiểu nhân công, dễ dàng theo dõi dòng tiền hàng ngày",
        ],
        ctaLabel: "Nhận tư vấn mô hình Giặt sấy tự động",
        ctaHref: "#lien-he",
        ctaExternal: false,
      },
      {
        id: "chemicals",
        badge: "Mảng 03",
        icon: "droplet",
        title: "Sản phẩm Tẩy rửa, Nước rửa & Nước giặt",
        description:
          "Cung cấp dung dịch tẩy rửa chuyên dụng, nước rửa xe làm sạch nhanh – giữ bóng lâu và nước giặt, nước xả tối ưu định mức chi phí trên từng lượt sử dụng cho điểm kinh doanh và gia đình.",
        benefits: [
          "Nước rửa xe làm sạch nhanh, giữ bóng bền lâu",
          "Nước giặt, nước xả tối ưu định mức từng lượt dùng",
          "Phù hợp cả điểm kinh doanh dịch vụ lẫn hộ gia đình",
        ],
        ctaLabel: "Nhận báo giá & tư vấn định mức sản phẩm",
        ctaHref: "#lien-he",
        ctaExternal: false,
      },
    ],
  },
  efficiency: {
    eyebrow: "Hiệu quả vận hành & Kinh tế",
    headline:
      "4 trụ cột giúp nhà đầu tư vận hành tinh gọn và chủ động tăng trưởng",
    description:
      "EZ Wash không chỉ dừng ở việc cung cấp từng hạng mục rời rạc, mà đồng bộ từ quản lý số, khai thác doanh thu đến định mức tiêu hao để mỗi điểm bán đạt hiệu quả kinh tế bền vững.",
    featureImage: SITE_CONFIG.images.bayFeature,
    featureImageAlt:
      "Khoang rửa tiêu chuẩn tại hệ thống điểm Rửa xe 24h của EZ Wash",
    featureCaption: "Chuẩn hóa trải nghiệm để dễ dàng nhân bản điểm mới",
    pillars: [
      {
        id: "pillar-01",
        number: "01",
        title: "Quản lý & điều khiển tập trung",
        description:
          "Theo dõi trạng thái vận hành, kích hoạt gói dịch vụ và đối soát doanh thu theo từng lượt trên cùng một nền tảng quản trị minh bạch.",
      },
      {
        id: "pillar-02",
        number: "02",
        title: "Khai thác doanh thu 24/7",
        description:
          "Mô hình tự phục vụ đón trọn lưu lượng giờ cao điểm lẫn khung giờ tối, đêm muộn và sáng sớm mà không tăng áp lực ca trực nhân sự.",
      },
      {
        id: "pillar-03",
        number: "03",
        title: "Tối ưu chi phí trên từng lượt",
        description:
          "Chủ động nguồn nước rửa, nước giặt và dung dịch tẩy rửa chuyên dụng EZ Wash theo định mức rõ ràng, bảo vệ biên lợi nhuận bền vững.",
      },
      {
        id: "pillar-04",
        number: "04",
        title: "Kinh nghiệm từ điểm thực tế",
        description:
          "Quy trình bố trí mặt bằng, hướng dẫn khách hàng và vận hành được đúc kết từ thực tiễn để nhà đầu tư rút ngắn thời gian triển khai điểm mới.",
      },
    ],
  },
  process: {
    eyebrow: "Quy trình hợp tác",
    headline: "4 bước đồng hành từ khảo sát điểm bán đến mở rộng chuỗi",
    description:
      "Chọn từng bước bên dưới để xem chi tiết hạng mục EZ Wash cùng nhà đầu tư triển khai ở mỗi giai đoạn.",
    panelSubtitle: "Quy trình triển khai EZ Wash",
    ctaLabel: "Nhận tư vấn cho bước này",
    steps: [
      {
        id: "step-01",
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
        outcome:
          "Xác định rõ phương án kinh doanh khả thi trước khi triển khai đầu tư.",
      },
      {
        id: "step-02",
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
        outcome:
          "Có bản thiết kế đồng bộ, vận hành trơn tru cả giờ cao điểm lẫn ban đêm.",
      },
      {
        id: "step-03",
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
        outcome:
          "Điểm bán sẵn sàng đón khách ngay với chi phí tiêu hao minh bạch.",
      },
      {
        id: "step-04",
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
        outcome:
          "Duy trì dòng tiền ổn định và nền tảng vững chắc cho chiến lược mở chuỗi.",
      },
    ],
  },
  insights: {
    eyebrow: "Góc kinh doanh & Vận hành",
    headline: "Góc nhìn thực tiễn cho mô hình Rửa xe 24h & Giặt sấy tự động",
    description:
      "Lọc theo chủ đề và bấm vào từng bài viết để đọc nhanh bản tóm tắt cùng các điểm rút ra trọng tâm.",
    categories: ["Vận hành", "Kinh doanh", "Hiệu quả kinh tế"],
    articles: [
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
    ],
  },
  contact: {
    eyebrow: "Liên hệ EZ Wash",
    headline: "Sẵn sàng trao đổi cùng đội ngũ EZ Wash",
    description:
      "Kết nối với Công ty TNHH EZ Wash để nhận tư vấn về Rửa xe 24h, Hệ thống Giặt sấy tự động EZ Wash, nguồn tẩy rửa – nước rửa – nước giặt hoặc phương án hợp tác mở chuỗi.",
    zaloCtaLabel: "Nhắn Zalo tư vấn trực tiếp",
    formTitle: "Đăng ký tư vấn mô hình",
    formDescription:
      "Để lại thông tin để đội ngũ EZ Wash tư vấn bài toán vận hành và hợp tác phù hợp.",
    interestOptions: [
      "Rửa xe 24h",
      "Hệ thống Giặt sấy tự động EZ Wash",
      "Sản phẩm Tẩy rửa, Nước rửa & Nước giặt",
      "Hợp tác mở chuỗi",
    ],
  },
  brand: {
    brandName: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    taxId: SITE_CONFIG.taxId,
    slogan: SITE_CONFIG.slogan,
    siteUrl: SITE_CONFIG.siteUrl,
    copyrightYear: SITE_CONFIG.copyrightYear,
    footerSummary:
      "EZ Wash phát triển hệ sinh thái vệ sinh thông minh gồm Rửa xe 24h, hệ thống giặt sấy tự động và các dòng sản phẩm tẩy rửa chuyên dụng.",
    logoUrl: SITE_CONFIG.images.logo,
    carWashBranch: {
      name: SITE_CONFIG.carWashBranch.name,
      url: SITE_CONFIG.carWashBranch.url,
    },
    contact: {
      hotlineDisplay: SITE_CONFIG.contact.hotlineDisplay,
      hotlineRaw: SITE_CONFIG.contact.hotlineRaw,
      email: SITE_CONFIG.contact.email,
      googleMapsUrl: SITE_CONFIG.contact.googleMapsUrl,
    },
    navLinks: SITE_CONFIG.navLinks.map((link, idx) => ({
      id: `nav-${idx + 1}`,
      label: link.label,
      href: link.href,
    })),
    ecosystemFooterItems: SITE_CONFIG.ecosystemItems.map((item, idx) => ({
      id: `eco-footer-${idx + 1}`,
      name: item.name,
      description: item.description,
      href: item.href,
      external: item.external,
    })),
    socials: SITE_CONFIG.socials.map((s) => ({
      id: s.id,
      name: s.name,
      label: s.label,
      href: s.href,
    })),
  },
  seo: {
    pageTitle:
      "EZ Wash — Hệ Sinh Thái Rửa Xe 24h, Giặt Sấy Tự Động & Sản Phẩm Tẩy Rửa",
    titleTemplate: "%s | EZ Wash",
    metaDescription:
      "Công ty TNHH EZ Wash (MST 0319797485) phát triển hệ sinh thái vận hành tự động 24/7: hệ thống quản lý và điểm Rửa xe 24h, hệ thống Giặt sấy tự động, nước rửa và nước giặt tối ưu hiệu quả kinh tế.",
    faviconUrl: SITE_CONFIG.images.logo,
  },
};
