import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallButtons } from "@/components/snow/SnowCallNow";
import { snowBtn } from "@/components/snow/snow-ui";
import { GlcGlow, GlcGrain, GlcMark, GlcShard, GlcStackLines } from "@/components/design-library/GlcLayers";
import { ThreeActHeadline } from "@/components/ui/ThreeActHeadline";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

/**
 * Snow hub hero: the original field-footage loop behind a CTA-first layout.
 * Left: H1, problem, answer. Right (stacks on mobile): the quote + call panel on the yellow
 * offset plate. Base rail: reliability facts. The poster is the LCP image; reduced motion
 * keeps the poster only (handled inside BackgroundLoopVideo).
 */
export function SnowHero() {
  const { hero } = SNOW;
  const poster = SNOW_HUB_PAGE_IMAGES.hero;

  return (
    <section
      id="hero"
      aria-labelledby="snow-hub-h1"
      className="hero-stage band-dark-field relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Amy (2026-12-10): truck photo hero, no video. */}
        <Image
            src={poster.src}
            alt={poster.alt}
            fill
            priority
            quality={70}
            sizes="100vw"
            className="hero-bg-image object-cover object-[60%_center]"
          />
        {/* Left-weighted scrim so the copy always reads over moving footage. */}
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_12_11/0.72)_0%,rgb(10_12_11/0.5)_45%,rgb(10_12_11/0.9)_100%)] lg:bg-[linear-gradient(90deg,rgb(10_12_11/0.9)_0%,rgb(10_12_11/0.55)_45%,rgb(10_12_11/0.05)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[rgb(10_12_11/0.88)] to-transparent"
          aria-hidden
        />
      </div>
      <GlcGrain className="z-0" />
      <GlcGlow className="z-0" />
      <GlcStackLines className="-left-[60px] top-[120px] z-0 -rotate-[14deg] opacity-50" />
      <GlcMark placement="bottom-right" className="z-0" />
      <GlcShard className="absolute inset-x-0 bottom-0 z-[5]" />

      <div className="relative z-10 mx-auto w-full max-w-[min(100%,var(--max-bleed))] px-5 pb-24 pt-[calc(var(--site-header-offset)+2rem)] sm:px-10 lg:px-20 lg:pb-32 lg:pt-[calc(var(--site-header-offset)+4rem)]">
        <div className="mx-auto grid max-w-[var(--max)] gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Problem -> answer */}
          <div className="snow-hero-copy min-w-0 lg:col-span-7">
            <ThreeActHeadline
              id="snow-hub-h1"
              line1={hero.h1Line1}
              line2={hero.h1Line2}
              line3={hero.h1Line3}
            />

            <div className="hero-caption mt-8 max-w-[36rem]">
              <p className="font-serif text-2xl font-bold uppercase leading-tight tracking-[0.01em] text-[color:var(--y)] sm:text-3xl">
                {hero.problem}
              </p>
              <p className="mt-4 border-l-4 border-[color:var(--y)] pl-4 text-base leading-relaxed text-white sm:text-lg">
                {hero.sub}
              </p>
            </div>
          </div>

          {/* Action panel. */}
          <div className="hero-cta-row min-w-0 lg:col-span-5">
            {/* Frosted glass panel, the site's hero style (GLHero): no solid slab, no offset plate. */}
            <div>
              <div className="border border-white/10 bg-[rgb(10_12_11/0.72)] p-6 shadow-[0_24px_80px_rgb(0_0_0/0.35)] backdrop-blur-md sm:p-7">
                <p className="eyebrow text-[color:var(--y)]">Free site walk</p>
                <p className="mt-2 font-serif text-2xl uppercase leading-tight tracking-[0.01em] text-white sm:text-[1.7rem]">
                  {hero.ctaPanelTitle}
                </p>
                <Link
                  href="#quote"
                  className={`${snowBtn.primaryLg} mt-6 w-full`}
                >
                  {hero.primaryCta}
                </Link>
                <p className="mt-3 text-center text-sm text-white/76">{hero.reassurance}</p>

                <div className="hero-rule mt-6 h-px w-full bg-[color:var(--y)]/40" aria-hidden />
                <div className="pt-5">
                  <p className="text-sm text-white/76">{hero.ctaPanelCallLead}</p>
                  <SnowCallButtons className="mt-3 lg:grid-cols-1 xl:grid-cols-2" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reliability rail + coverage, the facts a property manager checks first. */}
        <div className="mx-auto mt-10 max-w-[var(--max)] lg:mt-12">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {SNOW.stats.map((stat) => (
              <li key={stat.value} className="border border-white/16 bg-[rgb(10_12_11/0.7)] p-4 backdrop-blur-sm transition hover:border-[color:var(--y)]/80 hover:bg-[rgb(10_12_11/0.82)]">
                <p className="font-serif text-2xl text-[color:var(--y)] sm:text-[1.7rem]">{stat.value}</p>
                <p className="mt-1 eyebrow text-white">{stat.label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 eyebrow text-white">Service coverage</p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Service coverage">
            {SNOW.areas.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="eyebrow inline-block border border-white/15 bg-[rgb(255_255_255/0.06)] px-3 py-1.5 text-white transition-colors hover:border-[color:var(--y)]/45"
                >
                  {link.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
