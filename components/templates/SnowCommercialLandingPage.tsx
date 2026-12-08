import Image from "next/image";
import Link from "next/link";
import { CommercialSnowLazyYouTube } from "@/components/templates/commercial-snow/CommercialSnowLazyYouTube";
import { SnowLandingCoverageCheck } from "@/components/templates/snow-commercial-landing/SnowLandingCoverageCheck";
import { SnowLandingMobileDock } from "@/components/templates/snow-commercial-landing/SnowLandingMobileDock";
import { SnowLandingQuoteForm } from "@/components/templates/snow-commercial-landing/SnowLandingQuoteForm";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";
import {
  SNOW_LANDING_COVERAGE,
  SNOW_LANDING_FAQS,
  SNOW_LANDING_FINAL_CTA,
  SNOW_LANDING_HERO,
  SNOW_LANDING_HERO_IMAGE,
  SNOW_LANDING_PROCESS,
  SNOW_LANDING_PROOF,
  SNOW_LANDING_SERVICES,
  SNOW_LANDING_TRUST,
  SNOW_LANDING_WHY,
} from "@/lib/site/snow-commercial-landing-data";
import { SNOW_HUB_CTV_POSTER } from "@/lib/site/snow-removal-media";

/** Sandbox commercial snow conversion landing — cinematic plow hero; quote lives below. */
export function SnowCommercialLandingPage() {
  const iframeTitle = `${ctvSnowFeature.segmentTitle} — ${ctvSnowFeature.ctvBodyParagraphs[0]}`;

  return (
    <>
      {/* 1 — Hero: full-bleed plow, copy + CTAs only */}
      <section
        id="hero"
        className="hero-stage section-major band-dark-field relative min-h-[min(92dvh,820px)] scroll-mt-[var(--header)] overflow-hidden"
        aria-labelledby="snow-landing-h1"
      >
        <div className="absolute inset-0 z-0" aria-hidden>
          <Image
            src={SNOW_LANDING_HERO_IMAGE.src}
            alt={SNOW_LANDING_HERO_IMAGE.alt}
            fill
            priority
            className="object-cover object-[68%_45%] sm:object-[72%_40%]"
            sizes="100vw"
          />
          {/* Soft left read-rail only — plow stays visible on the right */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_12_11/0.82)_0%,rgb(10_12_11/0.55)_38%,rgb(10_12_11/0.22)_62%,rgb(10_12_11/0.12)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_12_11/0.55)_0%,transparent_42%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_18%_55%,rgb(242_183_5/0.1),transparent_60%)]" />
        </div>
        <ClaudeLogicWatermark placement="bottom-right" mode="on-dark" className="z-[1] opacity-[0.1]" />

        <div className="relative z-10 mx-auto flex min-h-[min(92dvh,820px)] max-w-[min(100%,var(--max))] flex-col justify-end px-4 pb-10 pt-24 sm:px-6 sm:pb-12 lg:px-10 lg:pb-14">
          <div className="max-w-xl border-l-4 border-[color:var(--y)] pl-5 sm:max-w-2xl sm:pl-6">
            <p className="eyebrow text-white">{SNOW_LANDING_HERO.eyebrow}</p>
            <h1
              id="snow-landing-h1"
              className="mt-3 font-serif text-[clamp(2rem,5vw,3.75rem)] font-bold uppercase leading-[1.02] tracking-tight text-white"
            >
              {SNOW_LANDING_HERO.h1}
            </h1>
            <p className="mt-[var(--s7)] max-w-[34rem] font-sans text-[15px] leading-[1.72] text-white/90 sm:text-base">
              {SNOW_LANDING_HERO.lede}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={SNOW_LANDING_HERO.primaryCta.href}
                className="cta-hero-fill inline-flex min-h-[52px] items-center justify-center px-6 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em]"
              >
                {SNOW_LANDING_HERO.primaryCta.label}
              </Link>
              <a
                href={SNOW_LANDING_HERO.secondaryCta.href}
                className="inline-flex min-h-[52px] items-center justify-center border-2 border-white/90 bg-transparent px-6 py-3 text-center font-serif text-[11px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-[2px]"
              >
                {SNOW_LANDING_HERO.secondaryCta.label}
              </a>
            </div>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 pt-5 sm:mt-12">
            {SNOW_LANDING_HERO.trustStrip.map((item) => (
              <li key={item.label} className="flex min-h-[40px] items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 bg-[color:var(--y)]" aria-hidden />
                <span className="font-serif text-[11px] font-bold uppercase tracking-[0.08em] text-white/95 sm:text-xs">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 — Trust bar */}
      <section
        id="trust"
        className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden border-t border-[color:var(--g200)]"
        aria-labelledby="snow-landing-trust-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(242_183_5/0.04),transparent_40%)]" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[color:var(--y)]/50" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-7 sm:px-6 lg:px-10">
          <h2 id="snow-landing-trust-h2" className="sr-only">
            {SNOW_LANDING_TRUST.label}
          </h2>
          <p className="text-center font-sans text-sm text-ink-muted sm:text-[15px]">{SNOW_LANDING_TRUST.label}</p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {SNOW_LANDING_TRUST.propertyTypes.map((p) => (
              <li
                key={p.label}
                className="flex min-h-[40px] items-center justify-center px-3 font-serif text-[11px] font-bold uppercase tracking-[0.1em] text-ink/70"
              >
                {p.label}
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {SNOW_LANDING_TRUST.badges.map((b) => (
              <li
                key={b.label}
                className="inline-flex min-h-[32px] items-center bg-[color:var(--y)] px-3 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-ink"
              >
                {b.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quote — early conversion, off the hero */}
      <section
        id="quote"
        className="section-major relative scroll-mt-[calc(var(--header)+0.5rem)] overflow-hidden border-t border-[color:var(--g200)] bg-[rgb(243_242_238)]"
        aria-labelledby="snow-landing-quote-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_100%_0%,rgb(242_183_5/0.08),transparent)]" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-1 bg-[color:var(--y)]" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-10 px-4 py-[var(--section-v)] sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-ink">Request capacity</p>
            <h2
              id="snow-landing-quote-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl"
            >
              {SNOW_LANDING_HERO.formHeading}
            </h2>
            <p className="mt-[var(--s7)] max-w-md font-sans text-[15px] leading-[1.72] text-ink-muted sm:text-base">
              {SNOW_LANDING_HERO.formSub}
            </p>
            <div className="mt-8 border border-[color:var(--g200)] bg-[rgb(10_12_11)] p-5">
              <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--y)]">
                {SNOW_LANDING_FINAL_CTA.stormLabel}
              </p>
              <a
                href={SNOW_LANDING_FINAL_CTA.phoneHref}
                className="mt-2 inline-flex min-h-[48px] items-center font-serif text-2xl font-bold uppercase tracking-tight text-white underline-offset-4 hover:underline"
              >
                {SNOW_LANDING_FINAL_CTA.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-[color:var(--g200)] bg-white p-5 sm:p-7 lg:p-8">
              <SnowLandingQuoteForm idPrefix="snow-landing-quote" className="max-w-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 3 — CTV authority */}
      <section
        id="ctv"
        className="section-major relative scroll-mt-[var(--header)] overflow-hidden border-t border-white/10 bg-[rgb(12_14_13)]"
        aria-labelledby="snow-landing-ctv-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgb(242_183_5/0.07),transparent_48%)]" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgb(255_255_255/0.04),transparent_55%)]" aria-hidden />
        <ClaudeLogicWatermark placement="bottom-right" mode="on-dark" className="z-[1] opacity-[0.12]" />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-[color:var(--y)]">{ctvSnowFeature.eyebrow}</p>
            <h2
              id="snow-landing-ctv-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl"
            >
              {ctvSnowFeature.authorityH2}
            </h2>
            <p className="mt-[var(--s7)] font-sans text-[15px] leading-[1.72] text-white/90 sm:text-base">
              {ctvSnowFeature.authoritySub}
            </p>
          </div>
          <div className="relative mx-auto mt-10 flex max-w-4xl flex-col items-center">
            <CommercialSnowLazyYouTube
              embedSrc={ctvSnowFeature.segmentEmbedSrc}
              posterSrc={SNOW_HUB_CTV_POSTER.src}
              posterAlt={SNOW_HUB_CTV_POSTER.alt}
              iframeTitle={iframeTitle}
              posterKicker={ctvSnowFeature.posterKicker}
            />
            <p className="mt-4 font-serif text-sm font-bold uppercase tracking-[0.08em] text-white/90 sm:text-base">
              {ctvSnowFeature.asFeaturedOnLabel}
            </p>
          </div>
        </div>
      </section>

      {/* 4 — Services grid */}
      <section
        id="services"
        className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden border-t border-[color:var(--g200)]"
        aria-labelledby="snow-landing-services-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent,rgb(242_183_5/0.03)_50%,transparent)]" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-1 bg-[color:var(--y)]/40" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <header className="max-w-2xl pl-5">
            <p className="eyebrow text-ink">Commercial programs</p>
            <h2
              id="snow-landing-services-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl"
            >
              Services built for commercial sites
            </h2>
            <p className="mt-[var(--s7)] font-sans text-[15px] leading-[1.72] text-ink-muted sm:text-base">
              Icon-level clarity for procurement — each line links into the live snow hub for depth.
            </p>
          </header>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SNOW_LANDING_SERVICES.map((svc) => (
              <li key={svc.title} className="group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={svc.image.src}
                    alt={svc.image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
                    sizes="(min-width:1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_12_11/0.55),transparent_50%)]" aria-hidden />
                </div>
                <div className="flex flex-1 flex-col border-x border-b border-[color:var(--g200)] bg-white p-4 sm:p-5">
                  <h3 className="font-serif text-lg font-bold uppercase tracking-tight text-ink">{svc.title}</h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink-muted">{svc.body}</p>
                  <Link
                    href={svc.href}
                    className="mt-4 inline-flex min-h-[44px] items-center font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-ink underline-offset-4 hover:underline"
                  >
                    Learn more
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 — Why us */}
      <section
        id="why-us"
        className="section-major band-dark-field relative scroll-mt-[var(--header)] overflow-hidden border-t border-white/10"
        aria-labelledby="snow-landing-why-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgb(242_183_5/0.08),transparent_50%)]" aria-hidden />
        <ClaudeLogicWatermark placement="top-left" mode="on-dark" className="z-[1] opacity-[0.1]" />
        <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-10 px-4 py-[var(--section-v)] sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[color:var(--y)]">{SNOW_LANDING_WHY.eyebrow}</p>
            <h2
              id="snow-landing-why-h2"
              className="mt-3 max-w-xl font-serif text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
            >
              {SNOW_LANDING_WHY.h2}
            </h2>
            <ul className="mt-8 space-y-5">
              {SNOW_LANDING_WHY.points.map((p) => (
                <li key={p.title} className="flex gap-4 border border-white/10 bg-[rgb(0_0_0/0.25)] p-4 backdrop-blur-sm">
                  <span className="mt-1 h-3 w-3 shrink-0 bg-[color:var(--y)]" aria-hidden />
                  <div>
                    <p className="font-serif text-base font-bold uppercase tracking-[0.04em] text-white">{p.title}</p>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-white/80">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/15">
              <Image
                src={SNOW_LANDING_WHY.image.src}
                alt={SNOW_LANDING_WHY.image.alt}
                fill
                className="object-cover"
                sizes="(min-width:1024px) 45vw, 100vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_12_11/0.75),transparent_55%)]" aria-hidden />
              <div className="absolute bottom-4 left-4 right-4 border border-[color:var(--y)]/70 bg-[rgb(10_12_11/0.85)] p-4 backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
                <p className="font-serif text-4xl font-bold uppercase leading-none tracking-tight text-[color:var(--y)] sm:text-5xl">
                  {SNOW_LANDING_WHY.statValue}
                </p>
                <p className="mt-2 font-sans text-sm text-white/90">{SNOW_LANDING_WHY.statLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — Process */}
      <section
        id="process"
        className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden border-t border-[color:var(--g200)]"
        aria-labelledby="snow-landing-process-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_0%,rgb(242_183_5/0.06),transparent)]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <header className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-ink">{SNOW_LANDING_PROCESS.eyebrow}</p>
            <h2
              id="snow-landing-process-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl"
            >
              {SNOW_LANDING_PROCESS.h2}
            </h2>
          </header>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            <div
              className="pointer-events-none absolute left-[8%] right-[8%] top-5 hidden h-px bg-[color:var(--g200)] md:block"
              aria-hidden
            />
            {SNOW_LANDING_PROCESS.steps.map((step) => (
              <li key={step.n} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span className="relative z-[1] flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[color:var(--ink)] bg-[color:var(--y)] font-serif text-sm font-bold text-ink md:mx-auto">
                  {step.n}
                </span>
                <div className="min-w-0 md:mt-4">
                  <h3 className="font-serif text-lg font-bold uppercase tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7 — Coverage */}
      <section
        id="coverage"
        className="section-major band-dark-field relative scroll-mt-[var(--header)] overflow-hidden border-t border-white/10"
        aria-labelledby="snow-landing-coverage-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(200deg,rgb(242_183_5/0.06),transparent_45%)]" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-10 px-4 py-[var(--section-v)] sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[color:var(--y)]">{SNOW_LANDING_COVERAGE.eyebrow}</p>
            <h2
              id="snow-landing-coverage-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
            >
              {SNOW_LANDING_COVERAGE.h2}
            </h2>
            <div className="relative mt-8 border border-white/15 bg-white p-4 sm:p-5">
              <SnowLandingCoverageCheck />
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SNOW_LANDING_COVERAGE.towns.map((town) => (
                <li
                  key={town}
                  className="inline-flex min-h-[36px] items-center border border-white/25 px-3 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90"
                >
                  {town}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div
              className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-[rgb(18_22_20)] sm:aspect-[16/11]"
              role="img"
              aria-label={SNOW_LANDING_COVERAGE.mapAriaLabel}
            >
              <svg viewBox="0 0 640 440" className="h-full w-full" aria-hidden>
                <defs>
                  <pattern id="snow-map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M24 0H0V24" fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="640" height="440" fill="url(#snow-map-grid)" />
                <polygon
                  points="120,80 280,50 420,70 520,140 560,260 480,360 300,400 140,340 80,220"
                  fill="rgb(242 183 5 / 0.18)"
                  stroke="rgb(242 183 5 / 0.7)"
                  strokeWidth="2"
                />
                <polygon
                  points="200,140 310,110 390,160 360,250 240,270"
                  fill="rgb(242 183 5 / 0.28)"
                  stroke="rgb(242 183 5)"
                  strokeWidth="1.5"
                />
                <circle cx="260" cy="190" r="6" fill="rgb(242 183 5)" />
                <text x="274" y="196" fill="white" fontSize="14" fontFamily="system-ui,sans-serif">
                  Barrie
                </text>
                <circle cx="380" cy="150" r="5" fill="rgb(255 255 255 / 0.85)" />
                <text x="392" y="155" fill="rgb(255 255 255 / 0.85)" fontSize="12" fontFamily="system-ui,sans-serif">
                  Orillia
                </text>
                <circle cx="220" cy="250" r="5" fill="rgb(255 255 255 / 0.85)" />
                <text x="232" y="255" fill="rgb(255 255 255 / 0.85)" fontSize="12" fontFamily="system-ui,sans-serif">
                  Innisfil
                </text>
              </svg>
              <p className="absolute bottom-3 left-3 right-3 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                Territory overlay · Simcoe County commercial dispatch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8 — Social proof */}
      <section
        id="proof"
        className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden border-t border-[color:var(--g200)]"
        aria-labelledby="snow-landing-proof-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(242_183_5/0.04))]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-[var(--section-v)] sm:px-6 lg:px-10">
          <header className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-ink">{SNOW_LANDING_PROOF.eyebrow}</p>
            <h2
              id="snow-landing-proof-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl"
            >
              {SNOW_LANDING_PROOF.h2}
            </h2>
          </header>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {SNOW_LANDING_PROOF.testimonials.map((t) => (
              <li key={t.propertyType} className="flex flex-col border border-[color:var(--g200)] bg-white p-5">
                <span className="font-serif text-3xl leading-none text-[color:var(--y)]" aria-hidden>
                  “
                </span>
                <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink">{t.quote}</p>
                <div className="mt-4 border-t border-[color:var(--g200)] pt-3">
                  <p className="font-serif text-sm font-bold uppercase tracking-tight text-ink">{t.name}</p>
                  <p className="mt-0.5 font-sans text-xs text-ink-muted">{t.propertyType}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {SNOW_LANDING_PROOF.photoRow.map((shot) => (
              <li key={shot.caption} className="relative aspect-[4/3] overflow-hidden border border-[color:var(--g200)]">
                <Image src={shot.image.src} alt={shot.image.alt} fill className="object-cover" sizes="(min-width:640px) 33vw, 100vw" />
                <span className="absolute inset-x-0 bottom-0 bg-[rgb(10_12_11/0.7)] px-3 py-2 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  {shot.caption}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9 — FAQ */}
      <section
        id="faq"
        className="section-major relative scroll-mt-[var(--header)] overflow-hidden border-t border-[color:var(--g200)] bg-[rgb(243_242_238)]"
        aria-labelledby="snow-landing-faq-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(242_183_5/0.05),transparent_35%)]" aria-hidden />
        <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-[color:var(--y)]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[min(100%,48rem)] px-4 py-[var(--section-v)] sm:px-6">
          <header className="text-center">
            <p className="eyebrow text-ink">Commercial FAQs</p>
            <h2
              id="snow-landing-faq-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl"
            >
              Contracts, triggers, billing & liability
            </h2>
          </header>
          <div className="mt-10 space-y-2">
            {SNOW_LANDING_FAQS.map((faq, i) => (
              <details
                key={faq.q}
                name="snow-landing-faq"
                className="group border border-[color:var(--g200)] bg-white shadow-sm"
                open={i === 0}
              >
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-serif text-sm font-bold uppercase tracking-tight text-ink marker:content-none sm:text-base [&::-webkit-details-marker]:hidden">
                  <span className="text-left">{faq.q}</span>
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center border border-[color:var(--g200)] font-sans text-lg leading-none text-ink group-open:bg-[color:var(--y)]"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="border-t border-[color:var(--g200)] px-4 py-4 font-sans text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — Final CTA */}
      <section
        id="final-cta"
        className="section-major relative scroll-mt-[var(--header)] overflow-hidden border-t border-[color:var(--y)]/40 bg-[rgb(10_12_11)]"
        aria-labelledby="snow-landing-final-h2"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgb(242_183_5/0.14),transparent)]" aria-hidden />
        <ClaudeLogicWatermark placement="bottom-left" mode="on-dark" className="z-[1] opacity-[0.1]" />
        <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-[color:var(--y)]">{SNOW_LANDING_FINAL_CTA.eyebrow}</p>
            <h2
              id="snow-landing-final-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl"
            >
              {SNOW_LANDING_FINAL_CTA.h2}
            </h2>
            <p className="mt-[var(--s7)] font-sans text-[15px] leading-[1.72] text-white/90 sm:text-base">
              {SNOW_LANDING_FINAL_CTA.sub}
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href={SNOW_LANDING_FINAL_CTA.primaryCta.href}
                className="cta-hero-fill inline-flex min-h-[48px] items-center justify-center px-6 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em]"
              >
                {SNOW_LANDING_FINAL_CTA.primaryCta.label}
              </Link>
              <div className="text-center sm:text-left">
                <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--y)]">
                  {SNOW_LANDING_FINAL_CTA.stormLabel}
                </p>
                <a
                  href={SNOW_LANDING_FINAL_CTA.phoneHref}
                  className="mt-1 inline-flex min-h-[44px] items-center font-serif text-2xl font-bold uppercase tracking-tight text-white underline-offset-4 hover:underline sm:text-3xl"
                >
                  {SNOW_LANDING_FINAL_CTA.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
          <div className="mx-auto mt-10 max-w-3xl border-t border-white/15 pt-6 text-center">
            <p className="eyebrow text-white/80">{SNOW_LANDING_FINAL_CTA.areasLabel}</p>
            <p className="mt-2 font-sans text-sm text-white/75">
              {SNOW_LANDING_COVERAGE.towns.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <SnowLandingMobileDock />
      {/* Spacer so sticky dock does not cover final content on small screens */}
      <div className="h-20 lg:hidden" aria-hidden />
    </>
  );
}
