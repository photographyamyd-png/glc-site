import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { snowBodyLight, snowBodyMuted, snowCardTitle } from "@/components/snow/snow-ui";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const COVERAGE_DETAIL = `${SNOW.areas.barrie} ${SNOW.areas.orillia}`;

const TILE_IMAGES: Record<(typeof SNOW.areas.links)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.areas;

export function SnowAreas() {
  return (
    <section
      id="coverage"
      className="section-major band-light relative isolate scroll-mt-[var(--header)] overflow-hidden view-reveal"
      aria-labelledby="snow-areas-h2"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-[color:var(--y)]/35 to-transparent"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="center-right" className="opacity-[0.07]" />

      <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] lg:grid-cols-12 lg:items-stretch">
        <figure className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:col-span-7 lg:min-h-[520px]">
          <Image
            src={SNOW_HUB_PAGE_IMAGES.areasFeature.src}
            alt={SNOW_HUB_PAGE_IMAGES.areasFeature.alt}
            fill
            className="object-cover object-center transition-[transform] duration-500 ease-[var(--ease)] hover:scale-[1.03] motion-reduce:hover:scale-100"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
          <div className="absolute inset-0 bg-[rgb(0_0_0/0.32)]" aria-hidden />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.78)] via-[rgb(0_0_0/0.28)] to-transparent"
            aria-hidden
          />
          <span
            className="pointer-events-none absolute right-4 top-4 font-serif text-[clamp(52px,8vw,64px)] font-bold leading-none tracking-[-0.04em] text-white/[0.11]"
            aria-hidden
          >
            05
          </span>
          <figcaption className="absolute inset-x-0 bottom-0 z-[1] px-6 py-7 sm:px-8 sm:py-8">
            <p className="eyebrow text-[color:var(--y)]">{SNOW.areas.eyebrow}</p>
            <p className="mt-2 font-serif text-lg font-bold uppercase tracking-[0.04em] text-white">
              {SNOW.areas.headingLine1}
            </p>
          </figcaption>
        </figure>

        <div className="relative flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-14 lg:col-span-5 lg:px-8 lg:py-16">
          <div className="mb-5 border-l-4 border-[color:var(--y)] pl-5">
            <p className="eyebrow text-ink">{SNOW.areas.eyebrow}</p>
            <h2
              id="snow-areas-h2"
              className="mt-2 font-serif text-2xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl"
            >
              <span className="block">{SNOW.areas.headingLine1}</span>
              <span className="mt-2 block text-[color:var(--y)]">{SNOW.areas.headingLine2}</span>
            </h2>
          </div>
          <p className={snowBodyLight}>{SNOW.areas.lede}</p>
          <p className={`mt-4 ${snowBodyLight}`}>{SNOW.areas.body}</p>
          <div className="mt-5 border border-[color:var(--g200)] border-l-4 border-l-[color:var(--y)] bg-[color:var(--brand-canvas)] p-4 shadow-[0_16px_40px_rgb(0_0_0/0.08)]">
            <ExpandableCopy text={COVERAGE_DETAIL} className={snowBodyMuted} />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 max-w-[min(100%,var(--max))] border-t border-[color:var(--g200)] pt-10 sm:mt-12 sm:pt-12 lg:mt-16 lg:pt-16">
        {/* 3+2 centered: six-col grid so bottom pair sits under the top three without a filler tile. */}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          {SNOW.areas.links.map((link, i) => {
            const media = TILE_IMAGES[link.image];
            // Desktop 3+2 centered on a 6-col grid; tablet centers the fifth card under a 2-col row.
            const span =
              i < 3
                ? "lg:col-span-2"
                : i === 3
                  ? "lg:col-span-2 lg:col-start-2"
                  : "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.75rem)] lg:col-span-2 lg:mx-0 lg:w-auto";
            return (
              <li key={`${link.city}-${link.href}`} className={span}>
                <Link
                  href={link.href}
                  className="card group relative flex min-h-[220px] flex-col overflow-hidden border border-[color:var(--g200)] bg-[color:var(--ink-deep)] shadow-[0_8px_28px_rgb(0_0_0/0.1)] transition-[box-shadow,transform,border-color] duration-300 ease-[var(--ease)] hover:-translate-y-0.5 hover:border-[color:var(--y)]/45 hover:shadow-[0_20px_48px_rgb(0_0_0/0.16)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
                >
                  <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
                    <Image
                      src={media.src}
                      alt=""
                      fill
                      className="object-cover opacity-95 transition-[transform] duration-500 ease-[var(--ease)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 z-[2] bg-[rgb(0_0_0/0.32)]" aria-hidden />
                  <div
                    className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[rgb(0_0_0/0.78)] via-[rgb(0_0_0/0.28)] to-transparent"
                    aria-hidden
                  />
                  <span className="relative z-[3] px-6 pt-6 sm:px-8 sm:pt-8">
                    <span className="eyebrow text-[color:var(--y)]">{link.city}</span>
                  </span>
                  <span className="relative z-[3] mt-auto px-6 pb-8 sm:px-8">
                    <span className={`block ${snowCardTitle}`}>{link.phrase}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
