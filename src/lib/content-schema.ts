export type SectionId =
  | "hero"
  | "ecosystem"
  | "efficiency"
  | "process"
  | "insights"
  | "contact";

export const ALL_SECTION_IDS: readonly SectionId[] = [
  "hero",
  "ecosystem",
  "efficiency",
  "process",
  "insights",
  "contact",
] as const;

export const SECTION_LABELS: Record<SectionId, string> = {
  hero: "Trang bìa (Hero)",
  ecosystem: "Hệ sinh thái EZ Wash",
  efficiency: "Hiệu quả vận hành & Kinh tế",
  process: "Quy trình hợp tác",
  insights: "Góc kinh doanh & Vận hành",
  contact: "Liên hệ & Tư vấn",
};

export interface CtaLink {
  label: string;
  href: string;
  external: boolean;
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
}

export interface CarWashTabItem {
  id: string;
  label: string;
  body: string;
  highlights: string[];
}

export type EcosystemIcon = "laundry" | "droplet" | "sparkles" | "shield";

export interface EcosystemCardItem {
  id: string;
  badge: string;
  icon: EcosystemIcon;
  title: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
  ctaHref: string;
  ctaExternal: boolean;
}

export interface EfficiencyPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProcessStepItem {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  outcome: string;
}

export interface InsightArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  excerpt: string;
  summaryParagraphs: string[];
  keyPoints: string[];
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterEcosystemItem {
  id: string;
  name: string;
  description: string;
  href: string;
  external: boolean;
}

export type SocialPlatform = "facebook" | "tiktok" | "youtube";

export interface SocialItem {
  id: SocialPlatform;
  name: string;
  label: string;
  href: string;
}

export interface SiteContent {
  layout: {
    sectionOrder: SectionId[];
    hiddenSections: SectionId[];
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    metrics: HeroMetric[];
    heroImage: string;
    heroImageAlt: string;
    featureCardEyebrow: string;
    featureCardTitle: string;
    featureCardCtaLabel: string;
    featureCardCtaHref: string;
  };
  ecosystem: {
    eyebrow: string;
    headline: string;
    description: string;
    mainCard: {
      badgePrimary: string;
      badgeSecondary: string;
      title: string;
      ctaLabel: string;
      ctaUrl: string;
      ctaNote: string;
      tabs: CarWashTabItem[];
    };
    secondaryCards: EcosystemCardItem[];
  };
  efficiency: {
    eyebrow: string;
    headline: string;
    description: string;
    featureImage: string;
    featureImageAlt: string;
    featureCaption: string;
    pillars: EfficiencyPillar[];
  };
  process: {
    eyebrow: string;
    headline: string;
    description: string;
    panelSubtitle: string;
    ctaLabel: string;
    steps: ProcessStepItem[];
  };
  insights: {
    eyebrow: string;
    headline: string;
    description: string;
    categories: string[];
    articles: InsightArticle[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    zaloCtaLabel: string;
    formTitle: string;
    formDescription: string;
    interestOptions: string[];
  };
  brand: {
    brandName: string;
    legalName: string;
    taxId: string;
    slogan: string;
    siteUrl: string;
    copyrightYear: number;
    footerSummary: string;
    logoUrl: string;
    carWashBranch: {
      name: string;
      url: string;
    };
    contact: {
      hotlineDisplay: string;
      hotlineRaw: string;
      email: string;
      googleMapsUrl: string;
    };
    navLinks: NavLinkItem[];
    ecosystemFooterItems: FooterEcosystemItem[];
    socials: SocialItem[];
  };
  seo: {
    pageTitle: string;
    titleTemplate: string;
    metaDescription: string;
    faviconUrl: string;
  };
}

export interface DerivedContactLinks {
  telHref: string;
  zaloHref: string;
  emailHref: string;
  telephoneE164: string;
}

export function deriveContactLinks(
  contact: Pick<SiteContent["brand"]["contact"], "hotlineRaw" | "email">
): DerivedContactLinks {
  const digits = contact.hotlineRaw.replace(/\D/g, "") || "0818050721";
  const telephoneE164 = digits.startsWith("0")
    ? `+84${digits.slice(1)}`
    : digits.startsWith("84")
      ? `+${digits}`
      : `+${digits}`;
  const cleanEmail = contact.email.trim() || "info@ezwash.vn";

  return {
    telHref: `tel:${digits}`,
    zaloHref: `https://zalo.me/${digits}`,
    emailHref: `mailto:${cleanEmail}`,
    telephoneE164,
  };
}

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("#")) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("vbscript:") ||
    lower.startsWith("data:")
  ) {
    return false;
  }
  return (
    lower.startsWith("https://") ||
    lower.startsWith("http://") ||
    lower.startsWith("tel:") ||
    lower.startsWith("mailto:")
  );
}

const SAFE_DATA_IMAGE_REGEX =
  /^data:image\/(png|jpeg|jpg|webp|gif|avif|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]+$/i;

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (SAFE_DATA_IMAGE_REGEX.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isPlainObject(
  value: unknown
): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return [...fallback];
  return value.filter((item): item is string => typeof item === "string");
}

function isSectionId(value: unknown): value is SectionId {
  return (
    typeof value === "string" &&
    (ALL_SECTION_IDS as readonly string[]).includes(value)
  );
}

function asEcosystemIcon(
  value: unknown,
  fallback: EcosystemIcon
): EcosystemIcon {
  if (
    value === "laundry" ||
    value === "droplet" ||
    value === "sparkles" ||
    value === "shield"
  ) {
    return value;
  }
  return fallback;
}

function asSocialPlatform(
  value: unknown,
  fallback: SocialPlatform
): SocialPlatform {
  if (value === "facebook" || value === "tiktok" || value === "youtube") {
    return value;
  }
  return fallback;
}

function sanitizeSafeLink(value: unknown, fallback: string): string {
  if (typeof value === "string" && isSafeUrl(value)) {
    return value.trim();
  }
  return fallback;
}

function sanitizeSafeImage(value: unknown, fallback: string): string {
  if (typeof value === "string" && isSafeImageUrl(value)) {
    return value.trim();
  }
  return fallback;
}

export function mergeWithDefaultContent(
  input: unknown,
  defaults: SiteContent
): SiteContent {
  if (!isPlainObject(input)) {
    return structuredClone(defaults);
  }

  const rawLayout = isPlainObject(input.layout) ? input.layout : {};
  const rawOrder = Array.isArray(rawLayout.sectionOrder)
    ? rawLayout.sectionOrder.filter(isSectionId)
    : [];
  const sectionOrder: SectionId[] = [];
  for (const id of rawOrder) {
    if (!sectionOrder.includes(id)) sectionOrder.push(id);
  }
  for (const id of defaults.layout.sectionOrder) {
    if (!sectionOrder.includes(id)) sectionOrder.push(id);
  }
  const hiddenSections = Array.isArray(rawLayout.hiddenSections)
    ? Array.from(new Set(rawLayout.hiddenSections.filter(isSectionId)))
    : [...defaults.layout.hiddenSections];

  const rawHero = isPlainObject(input.hero) ? input.hero : {};
  const rawPrimaryCta = isPlainObject(rawHero.primaryCta)
    ? rawHero.primaryCta
    : {};
  const rawSecondaryCta = isPlainObject(rawHero.secondaryCta)
    ? rawHero.secondaryCta
    : {};
  const metrics = Array.isArray(rawHero.metrics)
    ? rawHero.metrics
        .filter(isPlainObject)
        .map((m, idx) => ({
          id: asString(m.id, `metric-${idx + 1}`),
          value: asString(m.value, ""),
          label: asString(m.label, ""),
        }))
    : structuredClone(defaults.hero.metrics);

  const rawEco = isPlainObject(input.ecosystem) ? input.ecosystem : {};
  const rawMainCard = isPlainObject(rawEco.mainCard) ? rawEco.mainCard : {};
  const tabs = Array.isArray(rawMainCard.tabs)
    ? rawMainCard.tabs
        .filter(isPlainObject)
        .map((t, idx) => ({
          id: asString(t.id, `tab-${idx + 1}`),
          label: asString(t.label, `Tab ${idx + 1}`),
          body: asString(t.body, ""),
          highlights: asStringArray(t.highlights, []),
        }))
    : structuredClone(defaults.ecosystem.mainCard.tabs);

  const secondaryCards = Array.isArray(rawEco.secondaryCards)
    ? rawEco.secondaryCards
        .filter(isPlainObject)
        .map((c, idx) => ({
          id: asString(c.id, `card-${idx + 1}`),
          badge: asString(c.badge, `Mảng ${String(idx + 2).padStart(2, "0")}`),
          icon: asEcosystemIcon(c.icon, idx % 2 === 0 ? "laundry" : "droplet"),
          title: asString(c.title, ""),
          description: asString(c.description, ""),
          benefits: asStringArray(c.benefits, []),
          ctaLabel: asString(c.ctaLabel, "Tìm hiểu thêm"),
          ctaHref: sanitizeSafeLink(c.ctaHref, "#lien-he"),
          ctaExternal: asBoolean(c.ctaExternal, false),
        }))
    : structuredClone(defaults.ecosystem.secondaryCards);

  const rawEff = isPlainObject(input.efficiency) ? input.efficiency : {};
  const pillars = Array.isArray(rawEff.pillars)
    ? rawEff.pillars
        .filter(isPlainObject)
        .map((p, idx) => ({
          id: asString(p.id, `pillar-${idx + 1}`),
          number: asString(p.number, String(idx + 1).padStart(2, "0")),
          title: asString(p.title, ""),
          description: asString(p.description, ""),
        }))
    : structuredClone(defaults.efficiency.pillars);

  const rawProc = isPlainObject(input.process) ? input.process : {};
  const steps = Array.isArray(rawProc.steps)
    ? rawProc.steps
        .filter(isPlainObject)
        .map((s, idx) => ({
          id: asString(s.id, `step-${idx + 1}`),
          step: asString(s.step, String(idx + 1).padStart(2, "0")),
          title: asString(s.title, ""),
          subtitle: asString(s.subtitle, ""),
          description: asString(s.description, ""),
          deliverables: asStringArray(s.deliverables, []),
          outcome: asString(s.outcome, ""),
        }))
    : structuredClone(defaults.process.steps);

  const rawInsights = isPlainObject(input.insights) ? input.insights : {};
  const categories = Array.isArray(rawInsights.categories)
    ? rawInsights.categories.filter(
        (c): c is string => typeof c === "string" && c.trim().length > 0
      )
    : [...defaults.insights.categories];
  const articles = Array.isArray(rawInsights.articles)
    ? rawInsights.articles
        .filter(isPlainObject)
        .map((a, idx) => ({
          id: asString(a.id, `article-${idx + 1}`),
          category: asString(a.category, categories[0] ?? "Vận hành"),
          title: asString(a.title, ""),
          readTime: asString(a.readTime, "4 phút đọc"),
          excerpt: asString(a.excerpt, ""),
          summaryParagraphs: asStringArray(a.summaryParagraphs, []),
          keyPoints: asStringArray(a.keyPoints, []),
        }))
    : structuredClone(defaults.insights.articles);

  const rawContact = isPlainObject(input.contact) ? input.contact : {};
  const rawBrand = isPlainObject(input.brand) ? input.brand : {};
  const rawBranch = isPlainObject(rawBrand.carWashBranch)
    ? rawBrand.carWashBranch
    : {};
  const rawBrandContact = isPlainObject(rawBrand.contact)
    ? rawBrand.contact
    : {};

  const navLinks = Array.isArray(rawBrand.navLinks)
    ? rawBrand.navLinks
        .filter(isPlainObject)
        .map((n, idx) => ({
          id: asString(n.id, `nav-${idx + 1}`),
          label: asString(n.label, ""),
          href: sanitizeSafeLink(n.href, "/#he-sinh-thai"),
        }))
    : structuredClone(defaults.brand.navLinks);

  const ecosystemFooterItems = Array.isArray(rawBrand.ecosystemFooterItems)
    ? rawBrand.ecosystemFooterItems
        .filter(isPlainObject)
        .map((item, idx) => ({
          id: asString(item.id, `eco-footer-${idx + 1}`),
          name: asString(item.name, ""),
          description: asString(item.description, ""),
          href: sanitizeSafeLink(item.href, "/#he-sinh-thai"),
          external: asBoolean(item.external, false),
        }))
    : structuredClone(defaults.brand.ecosystemFooterItems);

  const socials = Array.isArray(rawBrand.socials)
    ? rawBrand.socials
        .filter(isPlainObject)
        .map((s, idx) => ({
          id: asSocialPlatform(
            s.id,
            defaults.brand.socials[idx]?.id ?? "facebook"
          ),
          name: asString(s.name, ""),
          label: asString(s.label, ""),
          href: sanitizeSafeLink(s.href, "https://ezwash.vn"),
        }))
    : structuredClone(defaults.brand.socials);

  return {
    layout: {
      sectionOrder,
      hiddenSections,
    },
    hero: {
      badge: asString(rawHero.badge, defaults.hero.badge),
      headline: asString(rawHero.headline, defaults.hero.headline),
      subheadline: asString(rawHero.subheadline, defaults.hero.subheadline),
      primaryCta: {
        label: asString(rawPrimaryCta.label, defaults.hero.primaryCta.label),
        href: sanitizeSafeLink(
          rawPrimaryCta.href,
          defaults.hero.primaryCta.href
        ),
        external: asBoolean(
          rawPrimaryCta.external,
          defaults.hero.primaryCta.external
        ),
      },
      secondaryCta: {
        label: asString(
          rawSecondaryCta.label,
          defaults.hero.secondaryCta.label
        ),
        href: sanitizeSafeLink(
          rawSecondaryCta.href,
          defaults.hero.secondaryCta.href
        ),
        external: asBoolean(
          rawSecondaryCta.external,
          defaults.hero.secondaryCta.external
        ),
      },
      metrics,
      heroImage: sanitizeSafeImage(rawHero.heroImage, defaults.hero.heroImage),
      heroImageAlt: asString(rawHero.heroImageAlt, defaults.hero.heroImageAlt),
      featureCardEyebrow: asString(
        rawHero.featureCardEyebrow,
        defaults.hero.featureCardEyebrow
      ),
      featureCardTitle: asString(
        rawHero.featureCardTitle,
        defaults.hero.featureCardTitle
      ),
      featureCardCtaLabel: asString(
        rawHero.featureCardCtaLabel,
        defaults.hero.featureCardCtaLabel
      ),
      featureCardCtaHref: sanitizeSafeLink(
        rawHero.featureCardCtaHref,
        defaults.hero.featureCardCtaHref
      ),
    },
    ecosystem: {
      eyebrow: asString(rawEco.eyebrow, defaults.ecosystem.eyebrow),
      headline: asString(rawEco.headline, defaults.ecosystem.headline),
      description: asString(rawEco.description, defaults.ecosystem.description),
      mainCard: {
        badgePrimary: asString(
          rawMainCard.badgePrimary,
          defaults.ecosystem.mainCard.badgePrimary
        ),
        badgeSecondary: asString(
          rawMainCard.badgeSecondary,
          defaults.ecosystem.mainCard.badgeSecondary
        ),
        title: asString(rawMainCard.title, defaults.ecosystem.mainCard.title),
        ctaLabel: asString(
          rawMainCard.ctaLabel,
          defaults.ecosystem.mainCard.ctaLabel
        ),
        ctaUrl: sanitizeSafeLink(
          rawMainCard.ctaUrl,
          defaults.ecosystem.mainCard.ctaUrl
        ),
        ctaNote: asString(
          rawMainCard.ctaNote,
          defaults.ecosystem.mainCard.ctaNote
        ),
        tabs:
          tabs.length > 0
            ? tabs
            : structuredClone(defaults.ecosystem.mainCard.tabs),
      },
      secondaryCards,
    },
    efficiency: {
      eyebrow: asString(rawEff.eyebrow, defaults.efficiency.eyebrow),
      headline: asString(rawEff.headline, defaults.efficiency.headline),
      description: asString(
        rawEff.description,
        defaults.efficiency.description
      ),
      featureImage: sanitizeSafeImage(
        rawEff.featureImage,
        defaults.efficiency.featureImage
      ),
      featureImageAlt: asString(
        rawEff.featureImageAlt,
        defaults.efficiency.featureImageAlt
      ),
      featureCaption: asString(
        rawEff.featureCaption,
        defaults.efficiency.featureCaption
      ),
      pillars,
    },
    process: {
      eyebrow: asString(rawProc.eyebrow, defaults.process.eyebrow),
      headline: asString(rawProc.headline, defaults.process.headline),
      description: asString(rawProc.description, defaults.process.description),
      panelSubtitle: asString(
        rawProc.panelSubtitle,
        defaults.process.panelSubtitle
      ),
      ctaLabel: asString(rawProc.ctaLabel, defaults.process.ctaLabel),
      steps: steps.length > 0 ? steps : structuredClone(defaults.process.steps),
    },
    insights: {
      eyebrow: asString(rawInsights.eyebrow, defaults.insights.eyebrow),
      headline: asString(rawInsights.headline, defaults.insights.headline),
      description: asString(
        rawInsights.description,
        defaults.insights.description
      ),
      categories:
        categories.length > 0
          ? categories
          : [...defaults.insights.categories],
      articles,
    },
    contact: {
      eyebrow: asString(rawContact.eyebrow, defaults.contact.eyebrow),
      headline: asString(rawContact.headline, defaults.contact.headline),
      description: asString(
        rawContact.description,
        defaults.contact.description
      ),
      zaloCtaLabel: asString(
        rawContact.zaloCtaLabel,
        defaults.contact.zaloCtaLabel
      ),
      formTitle: asString(rawContact.formTitle, defaults.contact.formTitle),
      formDescription: asString(
        rawContact.formDescription,
        defaults.contact.formDescription
      ),
      interestOptions:
        Array.isArray(rawContact.interestOptions) &&
        rawContact.interestOptions.length > 0
          ? rawContact.interestOptions.filter(
              (item): item is string =>
                typeof item === "string" && item.trim().length > 0
            )
          : [...defaults.contact.interestOptions],
    },
    brand: {
      brandName: asString(rawBrand.brandName, defaults.brand.brandName),
      legalName: asString(rawBrand.legalName, defaults.brand.legalName),
      taxId: asString(rawBrand.taxId, defaults.brand.taxId),
      slogan: asString(rawBrand.slogan, defaults.brand.slogan),
      siteUrl: sanitizeSafeLink(rawBrand.siteUrl, defaults.brand.siteUrl),
      copyrightYear: asNumber(
        rawBrand.copyrightYear,
        defaults.brand.copyrightYear
      ),
      footerSummary: asString(
        rawBrand.footerSummary,
        defaults.brand.footerSummary
      ),
      logoUrl:
        typeof rawBrand.logoUrl === "string" &&
        (rawBrand.logoUrl.trim() === "" || isSafeImageUrl(rawBrand.logoUrl))
          ? rawBrand.logoUrl.trim()
          : defaults.brand.logoUrl,
      carWashBranch: {
        name: asString(rawBranch.name, defaults.brand.carWashBranch.name),
        url: sanitizeSafeLink(rawBranch.url, defaults.brand.carWashBranch.url),
      },
      contact: {
        hotlineDisplay: asString(
          rawBrandContact.hotlineDisplay,
          defaults.brand.contact.hotlineDisplay
        ),
        hotlineRaw: asString(
          rawBrandContact.hotlineRaw,
          defaults.brand.contact.hotlineRaw
        ),
        email: asString(rawBrandContact.email, defaults.brand.contact.email),
        googleMapsUrl: sanitizeSafeLink(
          rawBrandContact.googleMapsUrl,
          defaults.brand.contact.googleMapsUrl
        ),
      },
      navLinks,
      ecosystemFooterItems,
      socials,
    },
    seo: {
      pageTitle: asString(
        isPlainObject(input.seo) ? input.seo.pageTitle : undefined,
        defaults.seo.pageTitle
      ),
      titleTemplate: asString(
        isPlainObject(input.seo) ? input.seo.titleTemplate : undefined,
        defaults.seo.titleTemplate
      ),
      metaDescription: asString(
        isPlainObject(input.seo) ? input.seo.metaDescription : undefined,
        defaults.seo.metaDescription
      ),
      faviconUrl:
        isPlainObject(input.seo) &&
        typeof input.seo.faviconUrl === "string" &&
        (input.seo.faviconUrl.trim() === "" ||
          isSafeImageUrl(input.seo.faviconUrl))
          ? input.seo.faviconUrl.trim()
          : defaults.seo.faviconUrl,
    },
  };
}

export function validateSiteContent(
  input: unknown,
  defaults: SiteContent
): { valid: true; data: SiteContent } | { valid: false; error: string } {
  if (!isPlainObject(input)) {
    return { valid: false, error: "Dữ liệu nội dung không đúng định dạng JSON." };
  }

  const serialized = JSON.stringify(input);
  if (serialized.length > 2_000_000) {
    return {
      valid: false,
      error: "Dung lượng dữ liệu quá lớn (vượt quá giới hạn 2MB).",
    };
  }

  const checkLink = (value: unknown, fieldLabel: string): string | null => {
    if (typeof value === "string" && value.trim() !== "" && !isSafeUrl(value)) {
      return `Đường dẫn không hợp lệ ở mục "${fieldLabel}". Chỉ chấp nhận https://, http://, /, #, tel:, hoặc mailto:.`;
    }
    return null;
  };

  const checkImage = (value: unknown, fieldLabel: string): string | null => {
    if (
      typeof value === "string" &&
      value.trim() !== "" &&
      !isSafeImageUrl(value)
    ) {
      return `Đường dẫn hình ảnh không hợp lệ ở mục "${fieldLabel}".`;
    }
    return null;
  };

  const hero = isPlainObject(input.hero) ? input.hero : null;
  if (hero) {
    const err =
      checkImage(hero.heroImage, "Ảnh bìa Hero") ??
      (isPlainObject(hero.primaryCta)
        ? checkLink(hero.primaryCta.href, "Nút chính Hero")
        : null) ??
      (isPlainObject(hero.secondaryCta)
        ? checkLink(hero.secondaryCta.href, "Nút phụ Hero")
        : null) ??
      checkLink(hero.featureCardCtaHref, "Nút thẻ mô hình chủ lực");
    if (err) return { valid: false, error: err };
  }

  const eff = isPlainObject(input.efficiency) ? input.efficiency : null;
  if (eff) {
    const err = checkImage(eff.featureImage, "Ảnh khối Hiệu quả vận hành");
    if (err) return { valid: false, error: err };
  }

  const brand = isPlainObject(input.brand) ? input.brand : null;
  if (brand) {
    const err =
      checkImage(brand.logoUrl, "Logo thương hiệu") ??
      checkLink(brand.siteUrl, "Website URL") ??
      (isPlainObject(brand.carWashBranch)
        ? checkLink(brand.carWashBranch.url, "URL thương hiệu Rửa xe 24h")
        : null) ??
      (isPlainObject(brand.contact)
        ? checkLink(brand.contact.googleMapsUrl, "Link Google Maps")
        : null);
    if (err) return { valid: false, error: err };
  }

  const seo = isPlainObject(input.seo) ? input.seo : null;
  if (seo) {
    const err = checkImage(seo.faviconUrl, "Favicon trang web");
    if (err) return { valid: false, error: err };
  }

  const merged = mergeWithDefaultContent(input, defaults);

  if (!merged.hero.headline.trim()) {
    return { valid: false, error: "Tiêu đề chính (Hero) không được để trống." };
  }

  if (!merged.seo.pageTitle.trim()) {
    return {
      valid: false,
      error: "Tiêu đề trang (Title) không được để trống.",
    };
  }

  if (merged.ecosystem.mainCard.tabs.length === 0) {
    return {
      valid: false,
      error: "Mảng Rửa xe 24h cần ít nhất 1 tab nội dung.",
    };
  }

  if (merged.process.steps.length === 0) {
    return {
      valid: false,
      error: "Quy trình hợp tác cần ít nhất 1 bước.",
    };
  }

  return { valid: true, data: merged };
}
