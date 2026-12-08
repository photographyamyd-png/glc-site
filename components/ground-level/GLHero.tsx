import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BackgroundLoopVideo } from "@/components/ui/BackgroundLoopVideo";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { ThreeActHeadline } from "@/components/ui/ThreeActHeadline";
import { HERO, MARQUEE_PHRASES } from "@/lib/ground-level/homepage-copy";
import type { BrandLoopVideo } from "@/lib/site/brand-media";
import type { PrimaryServiceSlug } from "@/lib/site/registry";
import { cn } from "@/lib/utils";

export type GLHeroStat = string | { value: string; label: string };

export type GLHeroContent = {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  lede: string;
  stats: readonly GLHeroStat[];
  serviceCoverageLabel: string;
  /** When set (default variant), renders a full visible coverage sentence instead of the eyebrow label. */
  serviceCoverageSentence?: string;
  serviceBarLabels?: readonly string[];
  serviceShortcuts?: readonly { label: string; slug: PrimaryServiceSlug; sub?: string }[];
  primaryCta: { label: string; href: string; sub?: string };
  secondaryCta: { label: string; href: string; sub?: string };
  marqueePhrases: readonly string[];
};

function defaultHeroContent(): GLHeroContent {
  return {
    eyebrow: HERO.eyebrow,
    titleLine1: HERO.titleLine1,
    titleLine2: HERO.titleLine2,
    titleLine3: HERO.titleLine3,
    lede: HERO.lede,
    stats: HERO.stats,
    serviceCoverageLabel: HERO.serviceCoverageLabel,
    serviceBarLabels: HERO.serviceBarLabels,
    primaryCta: { label: HERO.primaryCta, href: "/contact" },
    secondaryCta: { label: HERO.secondaryCta, href: "/#services" },
    marqueePhrases: MARQUEE_PHRASES,
  };
}

function formatStat(s: GLHeroStat) {
  return typeof s === "string" ? s : `${s.value} ${s.label}`;
}

function parseStatParts(s: GLHeroStat): { value: string; label: string } | null {
  if (typeof s !== "string") return { value: s.value, label: s.label };
  const m = /^\s*(\S+)\s+(.+)$/.exec(s);
  if (!m) return null;
  return { value: m[1], label: m[2] };
}

function isInternalRoute(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

const MARKETING_IMAGE_ALT_DEFAULT =
  "Commercial excavation equipment operating on an active construction site";

export type GLHeroProps = {
  sectionId?: string;
  headingId?: string;
  content?: GLHeroContent;
  imageSrc?: string;
  /** Meaningful alt when `variant="marketing"` (authority-field DNA). */
  imageAlt?: string;
  showMarquee?: boolean;
  /**
   * `marketing` matches [HomeHeroSection] layers, header offset, glass panel, hero-metrics cards,
   * and secondary CTA as underlined text (not outline slab).
   */
  variant?: "default" | "marketing";
  /** Optional muted background loop; `imageSrc` / `imageAlt` serve as poster fallback. */
  loopVideo?: BrandLoopVideo;
  /** Slows the hero loop when set (e.g. `0.65` ≈ 65% speed). */
  loopVideoPlaybackRate?: number;
  /** Replaces the secondary CTA when set (e.g. dual-number call control). */
  secondarySlot?: ReactNode;
  /** Short line rendered directly under the primary CTA (default variant). */
  primaryCtaNote?: string;
  /** Compact chip rendered beside the eyebrow (default variant), e.g. press link. */
  badgeSlot?: ReactNode;
};

function HeroBackgroundMedia({
  imageSrc,
  imageAlt,
  loopVideo,
  loopVideoPlaybackRate,
  priority = true,
}: {
  imageSrc: string;
  imageAlt: string;
  loopVideo?: BrandLoopVideo;
  loopVideoPlaybackRate?: number;
  priority?: boolean;
}) {
  if (loopVideo) {
    return (
      <BackgroundLoopVideo
        src={loopVideo.src}
        posterSrc={loopVideo.posterSrc}
        posterAlt={imageAlt || loopVideo.ariaLabel}
        ariaLabel={loopVideo.ariaLabel}
        priority={priority}
        preload="metadata"
        playbackRate={loopVideoPlaybackRate}
        showOverlay
      />
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={imageAlt}
      fill
      priority={priority}
      quality={70}
      sizes="(max-width: 768px) 100vw, 1400px"
      className="hero-bg-image object-cover object-center"
    />
  );
}

export function GLHero({
  sectionId = "top",
  headingId = "hero-heading",
  content,
  imageSrc = "/images/services/Excavation/excavation-016.jpg",
  imageAlt,
  showMarquee = true,
  variant = "default",
  loopVideo,
  loopVideoPlaybackRate,
  secondarySlot,
  primaryCtaNote,
  badgeSlot,
}: GLHeroProps = {}) {
  const c = content ?? defaultHeroContent();
  const marqueeDup = [...c.marqueePhrases, ...c.marqueePhrases];
  const shortcuts = c.serviceShortcuts;
  const barLabels = c.serviceBarLabels;
  const resolvedAlt = variant === "marketing" ? imageAlt ?? MARKETING_IMAGE_ALT_DEFAULT : imageAlt ?? "";
  const hasVideoBg = Boolean(loopVideo);

  if (variant === "marketing") {
    return (
      <section
        id={sectionId}
        className={cn(
          "hero-stage band-dark-field relative isolate scroll-mt-[var(--site-header-offset)] overflow-hidden",
          hasVideoBg ? "min-h-0 md:min-h-[100svh]" : "min-h-[100svh]",
        )}
        aria-labelledby={headingId}
      >
        <div
          className={cn(
            "pointer-events-none overflow-hidden",
            hasVideoBg
              ? "relative z-0 mt-[var(--site-header-offset)] aspect-video max-h-[min(56.25vw,44svh)] w-full shrink-0 border-b border-white/10 md:absolute md:inset-0 md:mt-0 md:aspect-auto md:max-h-none md:border-0"
              : "absolute inset-0",
          )}
          aria-hidden={hasVideoBg ? true : undefined}
        >
          <HeroBackgroundMedia
            imageSrc={imageSrc}
            imageAlt={resolvedAlt}
            loopVideo={loopVideo}
            loopVideoPlaybackRate={loopVideoPlaybackRate}
          />
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-r",
              hasVideoBg
                ? "hidden md:block from-[rgb(10_12_11/0.72)] via-[rgb(10_12_11/0.48)] to-[rgb(10_12_11/0.2)] lg:via-[rgb(10_12_11/0.4)] lg:to-transparent"
                : "from-[rgb(10_12_11/0.92)] via-[rgb(10_12_11/0.78)] to-[rgb(10_12_11/0.28)] lg:via-[rgb(10_12_11/0.64)] lg:to-transparent",
            )}
            aria-hidden
          />
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-t",
              hasVideoBg
                ? "hidden md:block from-[rgb(10_12_11/0.55)] via-transparent to-[rgb(10_12_11/0.2)]"
                : "from-[rgb(10_12_11/0.7)] via-transparent to-[rgb(10_12_11/0.32)]",
            )}
            aria-hidden
          />
          <div
            className={cn("absolute inset-0 opacity-[0.14]", hasVideoBg && "hidden md:block")}
            style={{
              background:
                "radial-gradient(ellipse 82% 66% at 72% 40%, rgb(242 183 5 / 0.32) 0%, transparent 56%)",
            }}
            aria-hidden
          />
        </div>

        <ClaudeLogicWatermark placement="bottom-right" className="z-[1]" />

        <div
          className={cn(
            "relative z-10 mx-auto w-full max-w-[min(100%,var(--max-bleed))] px-7 pb-8 sm:px-10 sm:pb-10 lg:px-20 lg:pb-12",
            hasVideoBg && "pt-6 md:bg-transparent md:pt-[var(--site-header-offset)]",
          )}
        >
          <div className="mx-auto grid max-w-[var(--max)] gap-6 lg:grid-cols-1">
            <div className="rounded-none border border-white/10 bg-[rgb(10_12_11/0.32)] p-6 shadow-[0_20px_60px_rgb(0_0_0/0.22)] backdrop-blur-sm sm:p-7">
              <p className="hero-eyebrow label-overline-on-dark mb-0">{c.eyebrow}</p>
              <div className="mt-6">
                <ThreeActHeadline id={headingId} line1={c.titleLine1} line2={c.titleLine2} line3={c.titleLine3} />
              </div>
              <div className="hero-caption mt-5 max-w-[36rem]">
                <ExpandableCopy text={c.lede} className="text-[15px] leading-relaxed text-white/90 sm:text-base" />
              </div>
              <div className="hero-rule mt-6 h-px w-full max-w-md bg-[color:var(--y)]/40" aria-hidden />

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:max-w-[34rem]">
                {c.stats.map((stat) => {
                  const parts = parseStatParts(stat);
                  const key = formatStat(stat);
                  const inner = parts ? (
                    <>
                      <p className="font-serif text-xl text-[color:var(--y)] sm:text-2xl">{parts.value}</p>
                      <p className="mt-1 eyebrow text-white">{parts.label}</p>
                    </>
                  ) : (
                    <p className="font-serif text-xl text-white sm:text-2xl">{key}</p>
                  );
                  return (
                    <Link
                      key={key}
                      href="/about/"
                      className="rounded-none border border-white/16 bg-[rgb(10_12_11/0.5)] p-3 text-white backdrop-blur-sm transition hover:border-[color:var(--y)]/80 hover:bg-[rgb(10_12_11/0.68)]"
                    >
                      {inner}
                    </Link>
                  );
                })}
              </div>

              <p className="mt-6 eyebrow text-white">{c.serviceCoverageLabel}</p>
              {(shortcuts?.length || barLabels?.length) ? (
                <ul className="mt-3 flex flex-wrap gap-2" aria-label={c.serviceCoverageLabel}>
                  {shortcuts?.length
                    ? shortcuts.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/services/${item.slug}`}
                            aria-label={`${item.label} — service page`}
                            className="eyebrow inline-block border border-white/15 bg-[rgb(255_255_255/0.06)] px-3 py-1.5 text-white transition-colors hover:border-[color:var(--y)]/45"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))
                    : barLabels!.map((label) => (
                        <li
                          key={label}
                          className="eyebrow border border-white/15 bg-[rgb(255_255_255/0.06)] px-3 py-1.5 text-white"
                        >
                          {label}
                        </li>
                      ))}
                </ul>
              ) : null}

              <div className="hero-cta-row mt-6 grid gap-3 border border-white/14 bg-[rgb(0_0_0/0.24)] p-4 sm:grid-cols-1 sm:items-center">
                <p className="text-xs leading-relaxed text-white/76">
                  Start with a scoped consultation, then move to pricing and mobilization.
                </p>
                {isInternalRoute(c.primaryCta.href) ? (
                  <Link href={c.primaryCta.href} className="cta-hero-fill px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]">
                    {c.primaryCta.label}
                  </Link>
                ) : (
                  <a href={c.primaryCta.href} className="cta-hero-fill px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]">
                    {c.primaryCta.label}
                  </a>
                )}
                {secondarySlot ??
                  (isInternalRoute(c.secondaryCta.href) ? (
                    <Link
                      href={c.secondaryCta.href}
                      className="eyebrow text-center text-white underline decoration-white/45 underline-offset-4 transition hover:text-[color:var(--y)] hover:decoration-[color:var(--y)]"
                    >
                      {c.secondaryCta.label}
                    </Link>
                  ) : (
                    <a
                      href={c.secondaryCta.href}
                      className="eyebrow text-center text-white underline decoration-white/45 underline-offset-4 transition hover:text-[color:var(--y)] hover:decoration-[color:var(--y)]"
                    >
                      {c.secondaryCta.label}
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {showMarquee ? (
          <div className="relative z-10 mx-auto w-full max-w-[min(100%,var(--max-bleed))] px-7 pb-8 sm:px-10 lg:px-20">
            <div
              className="hero-marquee w-full overflow-hidden border-y border-white/10 bg-[rgb(0_0_0/0.35)] py-3 backdrop-blur-sm"
              aria-hidden
            >
              <div className="hero-marquee-track flex w-max gap-10 pr-10">
                {marqueeDup.map((phrase, i) => (
                  <span key={`${phrase}-${i}`} className="shrink-0 eyebrow text-white">
                    {phrase}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section
      id={sectionId}
      className="hero-stage band-dark-field relative min-h-[100dvh] w-full scroll-mt-[var(--header)] overflow-hidden"
      aria-labelledby={headingId}
    >
      <div className="absolute inset-0 overflow-hidden">
        <HeroBackgroundMedia
          imageSrc={imageSrc}
          imageAlt={resolvedAlt}
          loopVideo={loopVideo}
          loopVideoPlaybackRate={loopVideoPlaybackRate}
        />
      </div>
      <div
        className={`absolute inset-0 bg-gradient-to-t ${
          hasVideoBg
            ? "from-[rgb(10_12_11/0.96)] via-[rgb(20_24_22/0.62)] to-[rgb(15_18_16/0.4)]"
            : "from-[rgb(10_12_11/0.92)] via-[rgb(20_24_22/0.55)] to-[rgb(15_18_16/0.35)]"
        }`}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_30%,rgb(255_255_255/0.06),transparent_55%)]"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="bottom-right" className="z-[1]" />
      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[min(100%,var(--max-bleed))] flex-col justify-end px-7 pb-8 pt-[var(--site-header-offset)] sm:px-10 sm:pb-10 lg:justify-between lg:px-20 lg:pb-8 lg:pt-[var(--site-header-offset)]">
        <div className="max-w-[min(100%,var(--max))] space-y-0 rounded-sm border border-white/10 bg-[rgb(10_12_11/0.45)] p-6 shadow-[0_24px_80px_rgb(0_0_0/0.35)] backdrop-blur-md sm:p-8 lg:max-w-4xl lg:pt-10">
          {badgeSlot ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <p className="hero-eyebrow label-overline-on-dark mb-0">{c.eyebrow}</p>
              {badgeSlot}
            </div>
          ) : (
            <p className="hero-eyebrow label-overline-on-dark mb-0">{c.eyebrow}</p>
          )}
          <div className="mt-[var(--s7)]">
            <ThreeActHeadline id={headingId} line1={c.titleLine1} line2={c.titleLine2} line3={c.titleLine3} />
          </div>
          <div className="hero-caption mt-[var(--s7)] max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            <ExpandableCopy text={c.lede} className="text-base leading-relaxed text-white/85 sm:text-lg" />
          </div>
          <div className="hero-rule mt-8 h-px w-full max-w-md bg-[color:var(--y)]/40" aria-hidden />
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold text-white/90">
            {c.stats.map((s) => (
              <span key={formatStat(s)}>{formatStat(s)}</span>
            ))}
          </div>
          {c.serviceCoverageSentence ? (
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              {c.serviceCoverageSentence}
            </p>
          ) : (
            <p className="mt-6 eyebrow text-white">{c.serviceCoverageLabel}</p>
          )}
          {shortcuts?.length || barLabels?.length ? (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={c.serviceCoverageLabel}>
              {shortcuts?.length
                ? shortcuts.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        aria-label={`${item.label} — service page`}
                        className="eyebrow inline-block border border-white/15 bg-[rgb(255_255_255/0.06)] px-3 py-1.5 text-white transition-colors hover:border-[color:var(--y)]/45"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))
                : barLabels!.map((label) => (
                    <li
                      key={label}
                      className="eyebrow border border-white/15 bg-[rgb(255_255_255/0.06)] px-3 py-1.5 text-white"
                    >
                      {label}
                    </li>
                  ))}
            </ul>
          ) : null}
        </div>

        <div
          className={cn(
            "hero-cta-row mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap",
            primaryCtaNote ? "sm:items-start" : "sm:items-stretch",
          )}
        >
          {(() => {
            const primaryClass =
              "cta-hero-fill inline-flex min-h-[44px] items-center justify-center px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]";
            const primary = isInternalRoute(c.primaryCta.href) ? (
              <Link href={c.primaryCta.href} className={primaryClass}>
                {c.primaryCta.label}
              </Link>
            ) : (
              <a href={c.primaryCta.href} className={primaryClass}>
                {c.primaryCta.label}
              </a>
            );
            if (!primaryCtaNote) return primary;
            return (
              <div className="flex min-w-0 flex-col gap-2">
                {primary}
                <p className="text-center text-xs leading-snug text-white/85 sm:text-left">{primaryCtaNote}</p>
              </div>
            );
          })()}
          {secondarySlot ??
            (isInternalRoute(c.secondaryCta.href) ? (
              <Link
                href={c.secondaryCta.href}
                className="cta-outline-light inline-flex min-h-[44px] items-center justify-center px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]"
              >
                {c.secondaryCta.label}
              </Link>
            ) : (
              <a href={c.secondaryCta.href} className="cta-outline-light inline-flex min-h-[44px] items-center justify-center px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]">
                {c.secondaryCta.label}
              </a>
            ))}
        </div>
        {showMarquee ? (
          <div
            className="hero-marquee mt-8 w-full overflow-hidden border-y border-white/10 bg-[rgb(0_0_0/0.35)] py-3 backdrop-blur-sm sm:mt-10"
            aria-hidden
          >
            <div className="hero-marquee-track flex w-max gap-10 pr-10">
              {marqueeDup.map((phrase, i) => (
                <span key={`${phrase}-${i}`} className="shrink-0 eyebrow text-white">
                  {phrase}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
