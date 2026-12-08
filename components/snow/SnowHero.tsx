import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallNow } from "@/components/snow/SnowCallNow";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { ThreeActHeadline } from "@/components/ui/ThreeActHeadline";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

/**
 * Snow hub hero — problem → answer in the first screen, CTV News Barrie as the one bold proof
 * object (broadcast still on the brand's yellow offset plate), reliability facts as a base rail.
 * Reuses the site-wide `.hero-stage` entrance sequence (one orchestrated moment, reduced-motion safe).
 */
export function SnowHero() {
  const { hero } = SNOW;
  const poster = SNOW_HUB_PAGE_IMAGES.ctvPoster;

  return (
    <section
      id="hero"
      aria-labelledby="snow-hub-h1"
      className="hero-stage band-dark-field relative isolate overflow-hidden"
    >
      {/* Atmosphere: hero photo (LCP) under a left-weighted scrim so copy always reads. */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={SNOW_HUB_PAGE_IMAGES.hero.src}
          alt={SNOW_HUB_PAGE_IMAGES.hero.alt}
          fill
          priority
          quality={70}
          sizes="100vw"
          className="hero-bg-image object-cover object-[70%_center]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_12_11/0.86)_0%,rgb(10_12_11/0.72)_45%,rgb(10_12_11/0.94)_100%)] lg:bg-[linear-gradient(90deg,rgb(10_12_11/0.95)_0%,rgb(10_12_11/0.84)_44%,rgb(10_12_11/0.42)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[rgb(10_12_11/0.9)] to-transparent"
          aria-hidden
        />
      </div>
      <ClaudeLogicWatermark placement="bottom-right" className="z-0" />

      <div className="relative z-10 mx-auto w-full max-w-[min(100%,var(--max-bleed))] px-5 pb-10 pt-[calc(var(--site-header-offset)+2rem)] sm:px-10 lg:px-20 lg:pb-12 lg:pt-[calc(var(--site-header-offset)+3.5rem)]">
        <div className="mx-auto grid max-w-[var(--max)] gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Problem → answer → act */}
          <div className="snow-hero-copy min-w-0 lg:col-span-7">
            <ThreeActHeadline
              id="snow-hub-h1"
              line1={hero.h1Line1}
              line2={hero.h1Line2}
              line3={hero.h1Line3}
            />

            <div className="hero-caption mt-8 max-w-[34rem]">
              <p className="text-lg leading-snug text-white/65 sm:text-xl">{hero.problem}</p>
              <p className="mt-3 border-l-4 border-[color:var(--y)] pl-4 text-base leading-relaxed text-white sm:text-lg">
                {hero.sub}
              </p>
            </div>

            <div className="hero-cta-row mt-8 max-w-[40rem]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href="#quote"
                  className="cta-hero-fill inline-flex min-h-[52px] items-center justify-center px-8 text-center text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  {hero.primaryCta}
                </Link>
                <p className="text-center text-sm text-white/80 sm:text-left">{hero.reassurance}</p>
              </div>
              <p className="mt-6 text-sm text-white/80">Rather talk now? The owners pick up.</p>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <SnowCallNow tone="outline" showLabel={false} showNumbers />
              </div>
            </div>
          </div>

          {/* The one bold object: CTV broadcast still on the yellow offset plate. */}
          <figure className="hero-phone min-w-0 md:max-w-xl lg:col-span-5 lg:max-w-none">
            <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
              <div
                className="absolute bottom-0 right-0 left-3 top-3 bg-[color:var(--y)] sm:left-4 sm:top-4"
                aria-hidden
              />
              <Link
                href="#ctv"
                aria-label="Watch the CTV News Barrie segment featuring Ground Level Contracting"
                className="group relative block aspect-video overflow-hidden bg-[color:var(--ink-deep)] shadow-[0_24px_60px_rgb(0_0_0/0.45)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.7)] via-transparent to-transparent" aria-hidden />
                <span
                  className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[color:var(--y)] text-[color:var(--ink-deep)] ring-2 ring-white transition-transform duration-300 ease-[var(--ease)] group-hover:scale-110 motion-reduce:group-hover:scale-100 sm:size-20"
                  aria-hidden
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="absolute bottom-0 left-0 flex h-10 items-center bg-[#C8102E] px-3 font-label text-xs font-semibold uppercase tracking-[0.08em] text-white">
                  CTV News Barrie | {SNOW.ctv.date}
                </span>
              </Link>
            </div>
            <figcaption className="mt-4 max-w-md text-base leading-snug text-white">
              {hero.ctvCaption}{" "}
              <Link
                href="#ctv"
                className="whitespace-nowrap text-[color:var(--y)] underline decoration-[color:var(--y)]/50 underline-offset-4 hover:decoration-[color:var(--y)]"
              >
                {SNOW.ctv.watchCta}
              </Link>
            </figcaption>
          </figure>
        </div>

        {/* Reliability rail + coverage, the facts a property manager checks first. */}
        <div className="mx-auto mt-12 max-w-[var(--max)] border-t border-white/15 pt-6 lg:mt-14">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
            {SNOW.stats.map((stat) => (
              <li key={stat.value} className="border-l-2 border-[color:var(--y)] pl-3">
                <p className="font-serif text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm leading-snug text-white/80">{stat.label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-white/90">
            Serving{" "}
            {SNOW.areas.links.map((link, i, all) => (
              <span key={link.href}>
                <Link
                  href={link.href}
                  className="font-semibold text-white underline decoration-[color:var(--y)]/60 underline-offset-4 hover:text-[color:var(--y)]"
                >
                  {i === all.length - 1 ? `the rest of ${link.city}` : link.city}
                </Link>
                {i < all.length - 2 ? ", " : i === all.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
