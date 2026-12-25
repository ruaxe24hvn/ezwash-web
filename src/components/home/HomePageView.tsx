import type { ReactNode } from "react";
import CmsImage from "@/components/CmsImage";
import BusinessInsights from "@/components/home/BusinessInsights";
import CarWashTabs from "@/components/home/CarWashTabs";
import ContactForm from "@/components/home/ContactForm";
import CooperationProcess from "@/components/home/CooperationProcess";
import {
  deriveContactLinks,
  isSafeUrl,
  type EcosystemIcon,
  type SectionId,
  type SiteContent,
} from "@/lib/content-schema";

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

function EcosystemCardIcon({ icon }: { icon: EcosystemIcon }) {
  if (icon === "droplet") {
    return (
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
    );
  }
  if (icon === "sparkles") {
    return (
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
        <path d="M12 3l1.9 5.8L19.7 10.7l-5.8 1.9L12 18.4l-1.9-5.8-5.8-1.9 5.8-1.9z" />
      </svg>
    );
  }
  if (icon === "shield") {
    return (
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  return (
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

interface HomePageViewProps {
  content: SiteContent;
}

export default function HomePageView({ content }: HomePageViewProps) {
  const { hero, ecosystem, efficiency, process, insights, contact, brand } =
    content;
  const contactLinks = deriveContactLinks(brand.contact);
  const hiddenSet = new Set(content.layout.hiddenSections);

  const sectionRenderers: Record<SectionId, () => ReactNode> = {
    hero: () => {
      const primaryHref = isSafeUrl(hero.primaryCta.href)
        ? hero.primaryCta.href
        : "#he-sinh-thai";
      const secondaryHref = isSafeUrl(hero.secondaryCta.href)
        ? hero.secondaryCta.href
        : "#he-sinh-thai";
      const featureCtaHref = isSafeUrl(hero.featureCardCtaHref)
        ? hero.featureCardCtaHref
        : brand.carWashBranch.url;

      return (
        <section key="hero" className="water-bg-dark text-white">
          <DarkWaterOrbs />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-ez-ice backdrop-blur-md sm:text-sm">
                  <span className="h-2 w-2 rounded-full bg-ez-sky" />
                  <span>{hero.badge}</span>
                </div>

                <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                  {hero.headline}
                </h1>

                <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-white/85 sm:text-lg">
                  {hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={primaryHref}
                    target={hero.primaryCta.external ? "_blank" : undefined}
                    rel={
                      hero.primaryCta.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0094E8] px-6 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(0,148,232,0.34)] transition-all hover:-translate-y-0.5 hover:bg-ez-primary-dark hover:shadow-[0_14px_34px_rgba(0,148,232,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky sm:text-base"
                  >
                    <span>{hero.primaryCta.label}</span>
                    {hero.primaryCta.external ? (
                      <ArrowUpRightIcon className="h-4.5 w-4.5" />
                    ) : (
                      <ArrowRightIcon className="h-4.5 w-4.5" />
                    )}
                  </a>

                  <a
                    href={secondaryHref}
                    target={hero.secondaryCta.external ? "_blank" : undefined}
                    rel={
                      hero.secondaryCta.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky sm:text-base"
                  >
                    <span>{hero.secondaryCta.label}</span>
                    {hero.secondaryCta.external ? (
                      <ArrowUpRightIcon className="h-4.5 w-4.5" />
                    ) : (
                      <ArrowRightIcon className="h-4.5 w-4.5" />
                    )}
                  </a>
                </div>

                {hero.metrics.length > 0 ? (
                  <dl className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                    {hero.metrics.map((metric) => (
                      <div
                        key={metric.id}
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
                ) : null}
              </div>

              <div className="lg:col-span-6">
                <div className="water-glass-dark rounded-[28px] p-2.5 sm:p-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-ez-navy-deep">
                    <CmsImage
                      src={hero.heroImage}
                      alt={hero.heroImageAlt}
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
                        {hero.featureCardEyebrow}
                      </p>
                      <p className="text-sm font-bold text-ez-navy">
                        {hero.featureCardTitle}
                      </p>
                    </div>

                    <a
                      href={featureCtaHref}
                      target={
                        featureCtaHref.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        featureCtaHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ez-navy px-4 text-xs font-semibold text-white transition-colors hover:bg-ez-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                    >
                      <span>{hero.featureCardCtaLabel}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },

    ecosystem: () => (
      <section key="ecosystem" id="he-sinh-thai" className="water-bg-light">
        <LightWaterOrbs />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              {ecosystem.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              {ecosystem.headline}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              {ecosystem.description}
            </p>
          </div>

          <article className="water-glass mt-10 rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-ez-navy px-3.5 py-1 text-xs font-semibold tracking-wider text-white uppercase">
                {ecosystem.mainCard.badgePrimary}
              </span>
              <span className="inline-flex items-center rounded-full border border-ez-sky/80 bg-white/90 px-3 py-1 text-xs font-semibold text-ez-primary-dark">
                {ecosystem.mainCard.badgeSecondary}
              </span>
            </div>

            <h3 className="mt-4 max-w-4xl text-2xl font-extrabold leading-snug tracking-tight text-ez-navy sm:text-3xl">
              {ecosystem.mainCard.title}
            </h3>

            <CarWashTabs
              carWashUrl={ecosystem.mainCard.ctaUrl}
              ctaLabel={ecosystem.mainCard.ctaLabel}
              ctaNote={ecosystem.mainCard.ctaNote}
              tabs={ecosystem.mainCard.tabs}
            />
          </article>

          {ecosystem.secondaryCards.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
              {ecosystem.secondaryCards.map((card) => {
                const href = isSafeUrl(card.ctaHref) ? card.ctaHref : "#lien-he";
                return (
                  <article
                    key={card.id}
                    className="water-glass flex flex-col justify-between rounded-3xl p-6 sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-full bg-ez-ice px-3.5 py-1 text-xs font-semibold tracking-wider text-ez-primary-dark uppercase">
                          {card.badge}
                        </span>
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50/90 text-ez-primary-dark">
                          <EcosystemCardIcon icon={card.icon} />
                        </span>
                      </div>

                      <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ez-navy">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-text-secondary">
                        {card.description}
                      </p>

                      {card.benefits.length > 0 ? (
                        <ul className="mt-5 space-y-2.5">
                          {card.benefits.map((item, idx) => (
                            <li
                              key={`${card.id}-b-${idx}`}
                              className="flex items-start gap-2.5 text-sm font-medium text-ez-navy"
                            >
                              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ez-primary" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>

                    <div className="mt-7 border-t border-border-subtle/80 pt-5">
                      <a
                        href={href}
                        target={card.ctaExternal ? "_blank" : undefined}
                        rel={
                          card.ctaExternal ? "noopener noreferrer" : undefined
                        }
                        className="inline-flex items-center gap-2 text-sm font-semibold text-ez-primary-dark transition-colors hover:text-ez-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-primary"
                      >
                        <span>{card.ctaLabel}</span>
                        {card.ctaExternal ? (
                          <ArrowUpRightIcon className="h-4 w-4" />
                        ) : (
                          <ArrowRightIcon className="h-4 w-4" />
                        )}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>
    ),

    efficiency: () => (
      <section
        key="efficiency"
        id="hieu-qua"
        className="water-bg-light-alt border-y border-sky-100/80"
      >
        <LightWaterOrbs variant="alt" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              {efficiency.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              {efficiency.headline}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              {efficiency.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="water-glass rounded-3xl p-2.5 sm:p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ez-ice/40">
                  <CmsImage
                    src={efficiency.featureImage}
                    alt={efficiency.featureImageAlt}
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
                    {efficiency.featureCaption}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {efficiency.pillars.map((pillar) => (
                  <article
                    key={pillar.id}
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
    ),

    process: () => (
      <section key="process" id="quy-trinh" className="water-bg-light">
        <LightWaterOrbs />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              {process.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              {process.headline}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              {process.description}
            </p>
          </div>

          <div className="mt-10">
            <CooperationProcess
              steps={process.steps}
              panelSubtitle={process.panelSubtitle}
              ctaLabel={process.ctaLabel}
            />
          </div>
        </div>
      </section>
    ),

    insights: () => (
      <section
        key="insights"
        id="goc-kinh-doanh"
        className="water-bg-light-alt border-t border-sky-100/80"
      >
        <LightWaterOrbs variant="alt" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.18em] text-ez-primary-dark uppercase">
              {insights.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-ez-navy sm:text-4xl">
              {insights.headline}
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-text-secondary sm:text-lg">
              {insights.description}
            </p>
          </div>

          <div className="mt-8">
            <BusinessInsights
              categories={insights.categories}
              articles={insights.articles}
            />
          </div>
        </div>
      </section>
    ),

    contact: () => {
      const mapsUrl = isSafeUrl(brand.contact.googleMapsUrl)
        ? brand.contact.googleMapsUrl
        : "https://maps.google.com";
      const branchUrl = isSafeUrl(brand.carWashBranch.url)
        ? brand.carWashBranch.url
        : "https://www.ruaxe24h.vn";

      return (
        <section
          key="contact"
          id="lien-he"
          className="water-bg-dark text-white"
        >
          <DarkWaterOrbs />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-ez-sky uppercase">
                    {contact.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-4xl">
                    {contact.headline}
                  </h2>
                  <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-white/85 sm:text-lg">
                    {contact.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={contactLinks.telHref}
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
                          {brand.contact.hotlineDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                  </a>

                  <a
                    href={contactLinks.emailHref}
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
                        <p className="text-xs font-medium text-ez-ice/80">
                          Email
                        </p>
                        <p className="text-base font-bold text-white">
                          {brand.contact.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                  </a>

                  <a
                    href={mapsUrl}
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
                    href={branchUrl}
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
                          {brand.carWashBranch.name} (ruaxe24h.vn)
                        </p>
                      </div>
                    </div>
                    <ArrowUpRightIcon className="h-4.5 w-4.5 shrink-0 text-ez-sky" />
                  </a>
                </div>

                <div className="pt-1">
                  <a
                    href={contactLinks.zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-ez-sky/50 bg-white/10 px-5 text-sm font-semibold text-ez-ice backdrop-blur-md transition-colors hover:border-ez-sky hover:bg-ez-primary/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ez-sky"
                  >
                    <span>{contact.zaloCtaLabel}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  zaloHref={contactLinks.zaloHref}
                  hotlineDisplay={brand.contact.hotlineDisplay}
                  title={contact.formTitle}
                  description={contact.formDescription}
                  interestOptions={contact.interestOptions}
                />
              </div>
            </div>
          </div>
        </section>
      );
    },
  };

  return (
    <main className="flex-1 bg-background text-foreground">
      {content.layout.sectionOrder
        .filter((sectionId) => !hiddenSet.has(sectionId))
        .map((sectionId) => sectionRenderers[sectionId]())}
    </main>
  );
}
