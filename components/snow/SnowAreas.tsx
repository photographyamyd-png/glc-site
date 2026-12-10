import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { GlcStackLines } from "@/components/design-library/GlcLayers";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowContainer, snowSpace } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const TILE_IMAGES: Record<(typeof SNOW.areas.links)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.areas;

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

/** Whole-card link: visible text is the descriptive anchor; the ::after makes the panel clickable. */
function AreaLink({ href, phrase, city, className }: { href: string; phrase: string; city: string; className: string }) {
  return (
    <Link
      href={href}
      className={`mt-auto inline-flex items-start gap-2 pt-6 font-label text-sm font-bold uppercase leading-snug tracking-[0.12em] transition-[gap,color] duration-200 group-hover:gap-3.5 group-focus-within:gap-3.5 after:absolute after:inset-0 after:z-20 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-[3px] focus-visible:after:outline-[color:var(--y)] ${className}`}
    >
      <span>
        {phrase}
        <span className="sr-only">{` in ${city}`}</span>
      </span>
      <ArrowIcon className="mt-[3px] size-4 shrink-0" />
    </Link>
  );
}

/**
 * Coverage: an asymmetric three-panel layout, one treatment per area so no two look alike,
 * all sharing the hauling card DNA (rising panel, colour flip, sliding arrow, ghost word):
 *  - Barrie, the main market: tall full-photo panel; hover zooms the photo and runs a yellow bar.
 *  - Orillia: light panel with a photo inset; a charcoal panel rises and flips the text to white.
 *  - Simcoe County: solid brand-yellow panel; a charcoal panel rises and flips the text to yellow.
 */
export function SnowAreas() {
  const { areas } = SNOW;
  const [barrie, orillia, simcoe] = areas.links;
  const barrieImg = TILE_IMAGES[barrie.image];
  const orilliaImg = TILE_IMAGES[orillia.image];

  return (
    <section
      id="coverage"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-areas-h2"
    >
      {/* Brand L-mark (yellow + grey) filling the right third, with the stack lines used on the dark bands. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full overflow-hidden lg:w-1/3" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
        <img
          src="/images/Logos/claude-logic-mark.svg"
          alt=""
          width={100}
          height={100}
          className="absolute -right-[14%] top-[1%] h-auto w-[62vw] max-w-none opacity-[0.22] sm:w-[48vw] lg:right-[4%] lg:top-[3%] lg:w-[min(27vw,400px)] lg:opacity-[0.4]"
        />
      </div>
      <GlcStackLines tone="light" className="-z-10 right-[-120px] top-[38%] hidden -rotate-[14deg] opacity-80 lg:block" />
      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-areas-h2"
          tone="light"
          eyebrow={areas.eyebrow}
          line1={areas.headingLine1}
          line2={areas.headingLine2}
          lede={areas.lede}
        />

        <ul className={`${snowSpace.headToContent} grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_auto] lg:gap-5`}>
          {/* Barrie: feature panel, full photo, spans both rows on desktop. */}
          <li className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden bg-[color:var(--ink-deep)] lg:row-span-2 lg:min-h-[600px]">
            <Image
              src={barrieImg.src}
              alt={barrieImg.alt}
              fill
              className={`-z-10 object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.06] group-focus-within:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100`}
              sizes="(min-width: 1024px) 54vw, 100vw"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(30_28_26/0.95)] via-[rgb(30_28_26/0.55)] to-[rgb(30_28_26/0.05)]" aria-hidden />
            <span className="pointer-events-none absolute -right-3 top-4 -z-10 select-none font-serif text-[clamp(5rem,11vw,9rem)] font-bold uppercase leading-none tracking-[-0.04em] text-white/[0.12]" aria-hidden>
              {barrie.city}
            </span>
            <div className="relative flex flex-col px-6 pb-8 pt-10 sm:px-9 sm:pb-10">
              <span className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--y)]">
                <PinIcon className="size-4" />
                Home base
              </span>
              <h3 className="mt-3 font-serif text-[clamp(2.75rem,5vw,4rem)] font-bold uppercase leading-[0.9] tracking-[-0.01em] text-white">
                {barrie.city}
              </h3>
              <p className="mt-4 max-w-[46ch] text-base leading-[1.65] text-white/85">{areas.barrie}</p>
              <AreaLink href={barrie.href} phrase={barrie.phrase} city={barrie.city} className="text-[color:var(--y)]" />
            </div>
            {/* Yellow bar runs left to right along the base on hover. */}
            <span className={`absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[color:var(--y)] transition-transform duration-500 ${EASE} group-hover:scale-x-100 group-focus-within:scale-x-100 motion-reduce:transition-none`} aria-hidden />
          </li>

          {/* Orillia: light panel with photo inset; charcoal rises. */}
          <li className="group relative isolate overflow-hidden border border-[color:var(--g200)] bg-white/90 shadow-[0_8px_24px_rgb(0_0_0/0.06)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[color:var(--y)]/45 hover:shadow-[0_14px_36px_rgb(0_0_0/0.1)] motion-reduce:transform-none">
            <div className="relative z-10 grid gap-5 p-6 sm:grid-cols-[1fr_9.5rem] sm:p-8">
              <div className="flex flex-col">
                <span className={`inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-600)]`}>
                  <PinIcon className="size-4" />
                  Highway 11 corridor
                </span>
                <h3 className={`mt-3 font-serif text-3xl font-bold uppercase leading-none text-ink`}>
                  {orillia.city}
                </h3>
                <p className={`mt-3 text-[15px] leading-[1.65] text-[color:var(--text-600)] sm:text-base`}>
                  {areas.orillia}
                </p>
                <AreaLink href={orillia.href} phrase={orillia.phrase} city={orillia.city} className={`text-[color:var(--ink-deep)]`} />
              </div>
              <div className="relative hidden aspect-[3/4] self-start overflow-hidden sm:block">
                <Image
                  src={orilliaImg.src}
                  alt={orilliaImg.alt}
                  fill
                  className={`object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.08] group-focus-within:scale-[1.08] motion-reduce:transition-none`}
                  sizes="152px"
                />
              </div>
            </div>
          </li>

          {/* Simcoe County: same soft card as Orillia, GLC mark as its graphic. */}
          <li className="group relative isolate overflow-hidden border border-[color:var(--g200)] bg-white/90 shadow-[0_8px_24px_rgb(0_0_0/0.06)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[color:var(--y)]/45 hover:shadow-[0_14px_36px_rgb(0_0_0/0.1)] motion-reduce:transform-none">
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
            <img src="/images/Logos/claude-logic-mark.svg" alt="" width={100} height={100} className="pointer-events-none absolute -bottom-6 -right-6 -z-10 w-40 opacity-[0.12]" aria-hidden />
            <div className="relative z-10 flex flex-col p-6 sm:p-8">
              <span className="eyebrow inline-flex items-center gap-2 text-[color:var(--text-600)]">
                <PinIcon className="size-4 text-[color:var(--y)]" />
                Region-wide
              </span>
              <h3 className="mt-3 font-serif text-3xl font-bold uppercase leading-none text-ink">{simcoe.city}</h3>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-[color:var(--text-600)] sm:text-base">{areas.simcoe}</p>
              <AreaLink href={simcoe.href} phrase={simcoe.phrase} city={simcoe.city} className="text-ink" />
            </div>
          </li>
        </ul>

        <p className={`${snowSpace.contentToCta} border-l-4 border-[color:var(--y)] pl-5 text-[15px] leading-[1.72] text-ink sm:text-base`}>
          {areas.body}
        </p>
      </div>
    </section>
  );
}
