import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { CommercialSnowJsonLd } from "@/components/seo/CommercialSnowJsonLd";
import { CommercialSnowCtvAuthorityBlock } from "@/components/templates/commercial-snow/CommercialSnowCtvAuthorityBlock";
import { CommercialSnowFieldVideoRail } from "@/components/templates/commercial-snow/CommercialSnowFieldVideoRail";
import { CommercialSnowMobileCtaBar } from "@/components/templates/commercial-snow/CommercialSnowMobileCtaBar";
import { CommercialSnowPropertyTabs } from "@/components/templates/commercial-snow/CommercialSnowPropertyTabs";
import { GlcFaqDetailsGrid } from "@/components/faq/GlcFaqDetailsGrid";
import { GlcDnaLaneStyles } from "@/components/glc-dna/GlcDnaLaneStyles";
import { ProcessSection } from "@/components/glc-dna/sections/process-section";
import { CoverageSection } from "@/components/glc-dna/sections/coverage-section";
import {
  COMMERCIAL_SNOW_CREDENTIALS,
  COMMERCIAL_SNOW_HERO,
  COMMERCIAL_SNOW_MEDIA_PROOF,
  COMMERCIAL_SNOW_PROPERTY_TYPES,
  COMMERCIAL_SNOW_SERVICE_CARDS,
  COMMERCIAL_SNOW_SERVICE_DEEP_DIVES,
  COMMERCIAL_SNOW_SERVICES_CHAPTER,
  COMMERCIAL_SNOW_VALUE_PROP,
} from "@/lib/site/commercial-snow-page-data";
import { SNOW_GUIDE } from "@/lib/site/snow-guide-content";
import { SNOW_HUB_SECTION } from "@/lib/site/snow-removal-media";

/**
 * Snow removal, rebuilt from the approved section guide (Amy, 2026-12-10).
 * 8 sections, light/dark alternating, 5 FAQs (R1, R4). Codes refer to
 * /sandbox/design-library/brand/sections/.
 *
 * 1 H4 hero (dark, truck photo) · 2 P4 proof (light) · 3 P2 CTV (dark) · 4 P5 services (light)
 * 5 A4 process (dark) · 6 P6 site flow (light) · 7 L1 coverage (dark) · 8 F1 FAQ + close (light)
 */
export function SnowGuidePage() {
  const g = SNOW_GUIDE;
  return (
    <article className="relative pb-24 lg:pb-0">
      <CommercialSnowJsonLd
        faq={[...g.faq.items]}
        processHeading={g.process.heading + " " + g.process.headingAccent}
        processDescription={g.process.intro}
        steps={g.process.steps.map((s) => ({ id: s.num, title: s.title, body: s.desc }))}
      />

      {/* 1 · H4 hero — dark, truck photo (Amy, 2026-12-10) */}
      <section id="chapter-hero" className="relative scroll-mt-[var(--header)] overflow-hidden bg-[var(--ink-deep)]" aria-labelledby="snow-hero-h1">
        <Image src={SNOW_HUB_SECTION.hero.src} alt={SNOW_HUB_SECTION.hero.alt} fill priority className="object-cover object-[60%_center]" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgb(10_12_11/0.9)] via-[rgb(10_12_11/0.6)] to-[rgb(10_12_11/0.1)]" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.75)] via-transparent to-[rgb(10_12_11/0.25)]" aria-hidden />
        <ClaudeLogicWatermark placement="bottom-right" mode="on-dark" className="z-[1] opacity-[0.14]" />
        <div className="relative z-10 mx-auto flex min-h-[min(100dvh,880px)] max-w-[min(100%,var(--max-bleed,1440px))] flex-col justify-end px-5 pb-10 pt-[calc(var(--header)+2rem)] sm:px-10 lg:px-20 lg:pb-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-white/75">
            <Link href="/" className="hover:text-white hover:underline">Home</Link>
            <span aria-hidden> / </span>
            <Link href="/services/" className="hover:text-white hover:underline">Services</Link>
            <span aria-hidden> / </span>
            <span className="text-white">Snow removal</span>
          </nav>
          <div className="max-w-[44rem] border-l-4 border-[color:var(--y)] pl-5 sm:pl-7">
            <p className="hero-eyebrow label-overline-on-dark mb-0">{g.hero.eyebrow}</p>
            <h1 id="snow-hero-h1" className="mt-4 font-serif text-[clamp(2.6rem,7vw,5.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] text-white">
              <span className="block">{g.hero.lines[0]}</span>
              <span className="block text-[color:var(--y)]">{g.hero.lines[1]}</span>
              <span className="block">{g.hero.lines[2]}</span>
            </h1>
            <p className="mt-6 max-w-[36rem] text-[16px] leading-[1.65] text-white/90 sm:text-[17px]">{g.hero.lede}</p>
          </div>
          <div className="mt-8 grid max-w-[44rem] gap-3 border border-white/14 bg-[rgb(10_12_11/0.45)] p-4 backdrop-blur-md sm:grid-cols-2">
            <Link href={COMMERCIAL_SNOW_HERO.ctas.primary.href} className="cta-hero-fill flex min-h-[56px] items-center justify-center px-5 text-center text-[14px] font-semibold uppercase tracking-[0.08em]">
              {COMMERCIAL_SNOW_HERO.ctas.primary.label}
            </Link>
            <Link href={COMMERCIAL_SNOW_HERO.ctas.secondary.href} className="cta-outline-light flex min-h-[56px] items-center justify-center px-5 text-center text-[14px] font-semibold uppercase tracking-[0.08em]">
              {COMMERCIAL_SNOW_HERO.ctas.secondary.label}
            </Link>
          </div>
          <ul className="mt-5 flex max-w-[44rem] flex-wrap gap-2" aria-label="What every contract includes">
            {g.hero.chips.map((c) => (
              <li key={c} className="eyebrow border border-white/18 bg-[rgb(255_255_255/0.06)] px-3 py-2 text-white">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 · P4 proof — light band, dark frosted credentials panel, field video */}
      <section id="chapter-proof" className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden view-reveal" aria-labelledby="snow-proof-h2">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgb(242_183_5/0.07),transparent_55%)]" aria-hidden />
        <ClaudeLogicWatermark placement="bottom-left" mode="default" className="z-[1] opacity-[0.08]" />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <div className="border-l-4 border-[color:var(--y)] pl-5">
            <p className="eyebrow text-ink">{COMMERCIAL_SNOW_MEDIA_PROOF.eyebrow}</p>
            <h2 id="snow-proof-h2" className="mt-3 max-w-[22ch] font-serif text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[1.05] tracking-tight text-ink">
              {g.proof.headingBefore} <span className="text-[color:var(--y)]">{g.proof.headingAccent}</span>
            </h2>
            <p className="mt-5 max-w-[42rem] text-[16px] leading-[1.65] text-[color:var(--text-600)]">{g.proof.lede}</p>
          </div>
          <div className="relative mt-12">
            <div className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full bg-[color:var(--y)] sm:block" aria-hidden />
            <div className="relative overflow-hidden border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] p-6 text-white shadow-[0_30px_70px_rgb(0_0_0/0.28)] sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,rgb(242_183_5/0.14),transparent_60%)]" aria-hidden />
              <div className="relative z-10 grid grid-cols-2 gap-3 md:grid-cols-4">
                {g.proof.badges.map((b) => (
                  <div key={b.label} className="border border-white/12 bg-white/[0.05] p-4 backdrop-blur-sm transition-colors hover:border-[color:var(--y)]/60">
                    <p className="font-serif text-[clamp(1.5rem,2.4vw,2.75rem)] font-bold leading-none text-[color:var(--y)]">{b.stat}</p>
                    <p className="mt-3 font-serif text-sm font-bold uppercase tracking-tight text-white">{b.label}</p>
                    <p className="mt-2 text-[14px] leading-snug text-white/70">{b.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <blockquote className="mt-14 border-l-4 border-[color:var(--y)] bg-white p-6 shadow-[0_12px_32px_rgb(0_0_0/0.06)] sm:p-8">
            <p className="font-sans text-lg font-semibold italic leading-snug text-ink md:text-xl">&ldquo;{COMMERCIAL_SNOW_VALUE_PROP.pullQuote}&rdquo;</p>
          </blockquote>
          <div className="mt-10">
            <CommercialSnowFieldVideoRail />
          </div>
          <p className="sr-only">{COMMERCIAL_SNOW_CREDENTIALS.h2}</p>
        </div>
      </section>

      {/* 3 · P2 CTV feature — dark */}
      <CommercialSnowCtvAuthorityBlock />

      {/* 4 · P5 services — light, 6 photo cards */}
      <section id="chapter-services" className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden view-reveal" aria-labelledby="snow-services-h2">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_85%_0%,rgb(242_183_5/0.08),transparent_55%)]" aria-hidden />
        <ClaudeLogicWatermark placement="top-right" mode="default" className="z-[1] opacity-[0.07]" />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <div className="border-l-4 border-[color:var(--y)] pl-5">
            <p className="eyebrow text-ink">{COMMERCIAL_SNOW_SERVICES_CHAPTER.programsEyebrow}</p>
            <h2 id="snow-services-h2" className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[1.05] tracking-tight text-ink">
              {g.services.headingBefore} <span className="text-[color:var(--y)]">{g.services.headingAccent}</span>
            </h2>
            <p className="mt-5 max-w-[42rem] text-[16px] leading-[1.65] text-[color:var(--text-600)]">{g.services.lede}</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMMERCIAL_SNOW_SERVICE_CARDS.slice(0, 6).map((c, i) => {
              const dive = COMMERCIAL_SNOW_SERVICE_DEEP_DIVES.find((d) => d.anchor === c.anchor);
              const short = g.services.cardText[i] ?? c.teaser;
              return (
                <li key={c.anchor} id={c.anchor} className="scroll-mt-[calc(var(--header)+52px)]">
                  <Link
                    href={dive?.learnMoreHref ?? "/contact/"}
                    className="group flex h-full flex-col overflow-hidden border border-[color:var(--g200)] bg-white transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[color:var(--y)]/60 hover:shadow-[0_18px_40px_rgb(0_0_0/0.1)] motion-reduce:hover:translate-y-0"
                  >
                    {dive ? (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={dive.imageSrc}
                          alt={dive.imageAlt}
                          fill
                          className={cn("object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100", dive.imageObjectClass ?? "object-center")}
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        />
                        <span className="absolute right-3 top-2 font-serif text-[44px] font-bold leading-none text-white/30" aria-hidden>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-serif text-lg font-bold uppercase leading-snug tracking-[0.04em] text-ink">{c.title}</h3>
                      <p className="mt-2 text-[15px] leading-[1.65] text-[color:var(--text-600)]">{short}</p>
                      <span className="mt-auto pt-4 text-[14px] font-bold uppercase tracking-[0.08em] text-[color:var(--y)] transition-transform group-hover:translate-x-1">Learn more</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5 · A4 process — dark, 4 steps */}
      <GlcDnaLaneStyles />
      <div className="glc-dna-sandbox snow-process-dark band-dark-field section-major scroll-mt-[var(--header)]">
        <ProcessSection
          eyebrow={g.process.eyebrow}
          heading={g.process.heading}
          headingAccent={g.process.headingAccent}
          intro={g.process.intro}
          steps={[...g.process.steps]}
          sectionId="chapter-process"
          processHeadingId="snow-process-h2"
        />
      </div>

      {/* 6 · P6 site flow tabs — light */}
      <section id="chapter-coverage" className="section-major relative band-light scroll-mt-[var(--header)] overflow-hidden view-reveal">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgb(242_183_5/0.055),transparent_46%)]" aria-hidden />
        <ClaudeLogicWatermark placement="bottom-left" mode="default" className="z-[1] opacity-[0.1]" />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="border-l-4 border-[color:var(--y)] pl-5 lg:col-span-5">
              <p className="eyebrow text-ink">{COMMERCIAL_SNOW_PROPERTY_TYPES.sectionEyebrow}</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[1.05] tracking-tight text-ink">
                {g.siteFlow.headingBefore} <span className="text-[color:var(--y)]">{g.siteFlow.headingAccent}</span>
              </h2>
              <p className="mt-5 max-w-prose text-[16px] leading-[1.65] text-[color:var(--text-600)]">{g.siteFlow.lede}</p>
            </div>
            <div className="relative lg:col-span-7">
              <div className="bespoke-surface panel-machined relative border border-[color:var(--g200)] border-l-[5px] border-l-[color:var(--y)] bg-white p-5 shadow-[0_22px_64px_rgb(0_0_0/0.07)] sm:p-6 lg:p-8">
                <CommercialSnowPropertyTabs
                  tablistAria={COMMERCIAL_SNOW_PROPERTY_TYPES.tablistAria}
                  types={COMMERCIAL_SNOW_PROPERTY_TYPES.types}
                  imageCta={COMMERCIAL_SNOW_HERO.ctas.primary}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 · L1 coverage — dark */}
      <div className="glc-dna-sandbox">
        <CoverageSection {...g.coverage} areas={[...g.coverage.areas]} sectionId="chapter-areas" />
      </div>

      {/* 8 · F1 FAQ + closing call to action — light */}
      <section id="chapter-faq" className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden border-t-4 border-[color:var(--y)] view-reveal" aria-labelledby="snow-faq-h2">
        <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-10 px-4 py-[var(--section-v)] sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="border-l-4 border-[color:var(--y)] pl-5">
              <p className="eyebrow text-ink">{g.faq.eyebrow}</p>
              <h2 id="snow-faq-h2" className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-bold uppercase leading-[1.05] tracking-tight text-ink">
                {g.faq.headingBefore} <span className="text-[color:var(--y)]">{g.faq.headingAccent}</span>
              </h2>
              <p className="mt-5 max-w-prose text-[16px] leading-[1.65] text-[color:var(--text-600)]">{g.faq.lede}</p>
            </div>
            <div className="mt-8 border border-[color:var(--g200)] border-t-4 border-t-[color:var(--y)] bg-white p-6 shadow-[0_18px_44px_rgb(0_0_0/0.07)]">
              <p className="font-serif text-xl font-bold uppercase leading-tight text-ink">{g.close.heading}</p>
              <p className="mt-2 text-[15px] leading-[1.65] text-[color:var(--text-600)]">{g.close.text}</p>
              <div className="mt-5 grid gap-3">
                <Link href={COMMERCIAL_SNOW_HERO.ctas.primary.href} className="cta-primary flex min-h-[56px] items-center justify-center px-5 text-center text-[14px] font-semibold uppercase tracking-[0.08em]">
                  {COMMERCIAL_SNOW_HERO.ctas.primary.label}
                </Link>
                <Link href={COMMERCIAL_SNOW_HERO.ctas.secondary.href} className="flex min-h-[48px] items-center justify-center border border-[color:var(--ink)] px-5 text-center text-[14px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-[color:var(--ink)] hover:text-white">
                  {COMMERCIAL_SNOW_HERO.ctas.secondary.label}
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <GlcFaqDetailsGrid items={[...g.faq.items]} groupName="snow-faq" tone="light" className="w-full" />
          </div>
        </div>
      </section>

      <CommercialSnowMobileCtaBar />
    </article>
  );
}
