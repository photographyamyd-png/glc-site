import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowContainer, snowLede, snowSpace } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const TILE_IMAGES: Record<(typeof SNOW.areas.links)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.areas;

/** Same order as SNOW.areas.links: Barrie, Orillia, Simcoe County. */
const TOWN_DETAIL = [SNOW.areas.barrie, SNOW.areas.orillia, SNOW.areas.simcoe] as const;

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

/**
 * Coverage. Uses the hauling page's dark service-card DNA (library H4): charcoal panel, yellow line
 * icon, oversized ghost word, and the white wipe that rises from the bottom on hover/focus and flips the
 * text to dark. Here it is a joined three-panel strip under angled photo headers, framed by a yellow rail.
 * The whole panel is the link; the visible link text stays the descriptive anchor for the town page.
 */
export function SnowAreas() {
  const { areas } = SNOW;

  return (
    <section
      id="coverage"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-areas-h2"
    >
      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-areas-h2"
          tone="light"
          eyebrow={areas.eyebrow}
          line1={areas.headingLine1}
          line2={areas.headingLine2}
          lede={areas.lede}
        />

        <div className={`${snowSpace.headToContent} relative`}>
          {/* Offset yellow rail behind the strip, same move as the hauling cards' yellow edge. */}
          <div className="absolute inset-0 translate-x-2 translate-y-2 bg-[color:var(--y)] sm:translate-x-3 sm:translate-y-3" aria-hidden />
          <ul className="relative grid gap-[2px] bg-[color:var(--ink-deep)] md:grid-cols-3">
            {areas.links.map((link, i) => {
              const media = TILE_IMAGES[link.image];
              return (
                <li key={link.href} className="group relative flex flex-col bg-[color:var(--charcoal-deep)]">
                  <div className="relative aspect-[16/9] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_86%,0_100%)]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      className={`object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.06] group-focus-within:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100`}
                      sizes="(min-width: 768px) 32vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgb(30_28_26/0.7)] to-transparent" aria-hidden />
                  </div>

                  <div className="relative isolate flex flex-1 flex-col overflow-hidden px-5 pb-6 pt-5 sm:px-7 sm:pb-8">
                    {/* White wipe rising from the bottom, as on the hauling cards. */}
                    <span
                      className={`absolute inset-0 -z-10 origin-bottom scale-y-0 bg-white transition-transform duration-500 ${EASE} group-hover:scale-y-100 group-focus-within:scale-y-100 motion-reduce:transition-none`}
                      aria-hidden
                    />
                    <span
                      className="pointer-events-none absolute -right-2 bottom-2 -z-10 select-none font-serif text-[5.5rem] font-bold uppercase leading-none tracking-[-0.04em] text-white/[0.06] transition-colors duration-300 group-hover:text-[rgb(30_28_26/0.08)] group-focus-within:text-[rgb(30_28_26/0.08)]"
                      aria-hidden
                    >
                      {link.city.split(" ")[0]}
                    </span>

                    <PinIcon className="size-9 text-[color:var(--y)]" />
                    <h3 className="mt-4 font-serif text-[1.75rem] font-bold uppercase leading-none tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-[color:var(--ink-deep)] group-focus-within:text-[color:var(--ink-deep)] sm:text-[2rem]">
                      {link.city}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-white/70 transition-colors duration-300 group-hover:text-[color:var(--text-600)] group-focus-within:text-[color:var(--text-600)] sm:text-base">
                      {TOWN_DETAIL[i]}
                    </p>
                    <Link
                      href={link.href}
                      className="mt-auto inline-flex items-start gap-2 pt-6 font-label text-sm font-bold uppercase leading-snug tracking-[0.12em] text-[color:var(--y)] transition-[gap] duration-200 group-hover:gap-3.5 after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-[3px] focus-visible:after:outline-[color:var(--y)] group-hover:text-[color:var(--ink-deep)] group-focus-within:text-[color:var(--ink-deep)]"
                    >
                      <span>
                        {link.phrase}
                        <span className="sr-only">{` in ${link.city}`}</span>
                      </span>
                      <ArrowIcon className="mt-[3px] size-4 shrink-0 text-[color:var(--y)]" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className={`mt-14 lg:mt-16 border border-[color:var(--ink-deep)]/15 border-l-[6px] border-l-[color:var(--y)] bg-white px-5 py-4 ${snowLede} font-semibold text-[color:var(--ink-deep)]`}>
          {areas.body}
        </p>
      </div>
    </section>
  );
}
