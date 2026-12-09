import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { SnowIcon } from "@/components/snow/SnowIcon";
import { snowCardLight, snowContainer, snowLede, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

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
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-areas-h2"
    >
      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-areas-h2"
          tone="light"
          align="center"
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
                <article className={`relative flex h-full flex-col ${snowCardLight} transition-shadow duration-200 ease-[var(--ease)] group-hover:shadow-[0_24px_48px_rgb(30_28_26/0.18)]`}>
                  <div className="relative aspect-[2/1] overflow-hidden bg-[color:var(--ink-deep)] md:aspect-[16/9]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                      sizes="(min-width: 768px) 32vw, 100vw"
                    />
                  </div>
                  <div className="flex items-center gap-3 border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-5 py-4">
                    <SnowIcon name="pin" className="size-5 text-[color:var(--y)]" />
                    <h3 className="font-serif text-2xl font-bold uppercase leading-none tracking-[0.02em] text-white">
                      {link.city}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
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

        <p className={`${snowSpace.contentToCta} border-l-[6px] border-[color:var(--y)] bg-[color:var(--ink-deep)] px-6 py-5 ${snowLede} font-semibold text-white`}>
          {areas.body}
        </p>
      </div>
    </section>
  );
}
