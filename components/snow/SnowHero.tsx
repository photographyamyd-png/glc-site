import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallButtons } from "@/components/snow/SnowCallNow";
import { SnowIcon } from "@/components/snow/SnowIcon";
import { snowBtn, snowIconChipDark } from "@/components/snow/snow-ui";
import { BackgroundLoopVideo } from "@/components/ui/BackgroundLoopVideo";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { ThreeActHeadline } from "@/components/ui/ThreeActHeadline";
import { SNOW_HUB_HERO_LOOP_VIDEO, SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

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
        {SNOW_HUB_HERO_LOOP_VIDEO ? (
          <BackgroundLoopVideo
            src={SNOW_HUB_HERO_LOOP_VIDEO.src}
            posterSrc={poster.src}
            posterAlt={poster.alt}
            ariaLabel={poster.alt}
            decorative={false}
            priority
            preload="none"
            deferVideoMount
            showOverlay
            posterSizes="100vw"
            imageClassName="object-cover object-center"
          />
        ) : (
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            priority
            quality={70}
            sizes="100vw"
            className="hero-bg-image object-cover object-[60%_center]"
          />
        )}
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
      <ClaudeLogicWatermark placement="bottom-right" className="z-0" />

      <div className="relative z-10 mx-auto w-full max-w-[min(100%,var(--max-bleed))] px-5 pb-28 pt-[calc(var(--site-header-offset)+2rem)] sm:px-10 lg:px-20 lg:pb-36 lg:pt-[calc(var(--site-header-offset)+4rem)]">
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

          {/* The one bold object: the action panel on the brand's yellow offset plate. */}
          <div className="hero-cta-row min-w-0 lg:col-span-5">
            <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
              <div
                className="absolute bottom-0 left-3 right-0 top-3 bg-[color:var(--y)] sm:left-4 sm:top-4"
                aria-hidden
              />
              <div className="relative border border-white/15 bg-[color:var(--ink-deep)] p-6 shadow-[0_24px_60px_rgb(0_0_0/0.5)] sm:p-8">
                <p className="font-serif text-xl font-bold uppercase leading-tight tracking-[0.02em] text-white sm:text-2xl">
                  {hero.ctaPanelTitle}
                </p>
                <Link
                  href="#quote"
                  className={`${snowBtn.primaryLg} mt-6 w-full`}
                >
                  {hero.primaryCta}
                </Link>
                <p className="mt-3 text-center text-sm text-white/80">{hero.reassurance}</p>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <p className="text-sm text-white/80">{hero.ctaPanelCallLead}</p>
                  <SnowCallButtons className="mt-3 lg:grid-cols-1 xl:grid-cols-2" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated trust row: icon + bold label + one-line detail, inside the hero. */}
        <div className="mx-auto mt-10 max-w-[var(--max)] border-t border-white/15 pt-8 lg:mt-12">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4 lg:gap-8">
            {SNOW.stats.map((stat) => (
              <li key={stat.value} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <span className={snowIconChipDark}>
                  <SnowIcon name={stat.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-xl font-bold uppercase leading-none tracking-[0.02em] text-white sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-white/80">{stat.label}</span>
                </span>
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
