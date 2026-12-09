import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowContainer, snowLede, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";
import { SnowLayers } from "@/components/snow/SnowLayers";

const TILE_IMAGES: Record<(typeof SNOW.areas.links)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.areas;

/** Same order as SNOW.areas.links: Barrie, Orillia, Simcoe County. */
const TOWN_DETAIL = [SNOW.areas.barrie, SNOW.areas.orillia, SNOW.areas.simcoe] as const;

/**
 * Coverage: three scannable town cards (photo, town name, one local sentence, link to the
 * town page) instead of paragraphs.
 */
export function SnowAreas() {
  const { areas } = SNOW;

  return (
    <section
      id="coverage"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden view-reveal lg:scroll-mt-[72px]"
      aria-labelledby="snow-areas-h2"
    >
      <SnowLayers tone="light" mark="bottom-right" stack="top-left" />
      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-areas-h2"
          tone="light"
          eyebrow={areas.eyebrow}
          line1={areas.headingLine1}
          line2={areas.headingLine2}
          lede={areas.lede}
        />

        <ul className={`${snowSpace.headToContent} grid gap-6 md:grid-cols-3 lg:gap-8`}>
          {areas.links.map((link, i) => {
            const media = TILE_IMAGES[link.image];
            return (
              <li key={link.href} className="group relative">
                <article className="relative flex h-full flex-col border border-[color:var(--ink-deep)]/15 bg-white transition-shadow duration-200 ease-[var(--ease)] group-hover:shadow-[0_14px_32px_rgb(30_28_26/0.14)]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[color:var(--ink-deep)]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                      sizes="(min-width: 768px) 32vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.85)] via-[rgb(10_12_11/0.2)] to-transparent" aria-hidden />
                    <h3 className="absolute bottom-3 left-4 right-4 font-serif text-[2rem] font-bold uppercase leading-none tracking-tight text-white sm:left-5">
                      {link.city}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col border-t-4 border-[color:var(--y)] px-4 pb-5 pt-4 sm:px-5">
                    <p className={`${snowText} text-[color:var(--ink-deep)]`}>{TOWN_DETAIL[i]}</p>
                    <Link
                      href={link.href}
                      className="mt-auto pt-4 font-sans text-[15px] font-semibold text-[color:var(--ink-deep)] underline decoration-[color:var(--y)] decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--ink-deep)]"
                    >
                      {link.phrase}
                      <span className="sr-only"> in {link.city}</span>
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <p className={`${snowSpace.contentToCta} border border-[color:var(--ink-deep)]/15 border-l-[6px] border-l-[color:var(--y)] bg-white px-5 py-4 ${snowLede} font-semibold text-[color:var(--ink-deep)]`}>
          {areas.body}
        </p>
      </div>
    </section>
  );
}
