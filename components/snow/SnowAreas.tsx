import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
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
      <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="border-l-4 border-[color:var(--y)] pl-5 lg:col-span-7">
            <p className="eyebrow text-ink">{areas.eyebrow}</p>
            <h2
              id="snow-areas-h2"
              className="mt-2 font-serif text-[clamp(2rem,7vw,3.5rem)] font-bold uppercase leading-[1] tracking-tight text-[color:var(--ink-deep)]"
            >
              <span className="block">{areas.headingLine1}</span>{" "}
              <span className="mt-1 block">
                <span className="bg-[linear-gradient(transparent_58%,var(--y)_58%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                  {areas.headingLine2}
                </span>
              </span>
            </h2>
          </div>
          <p className="font-sans text-[17px] leading-[1.6] text-[color:var(--ink-deep)] lg:col-span-5">
            {areas.lede}
          </p>
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-3 lg:mt-12">
          {areas.links.map((link, i) => {
            const media = TILE_IMAGES[link.image];
            return (
              <li key={link.href} className="group relative pb-2 pr-2">
                <div className="absolute bottom-0 left-2 right-0 top-2 bg-[color:var(--ink-deep)]" aria-hidden />
                <article className="relative flex h-full flex-col border border-[color:var(--ink-deep)]/15 bg-white transition-transform duration-200 ease-[var(--ease)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-active:translate-x-0.5 group-active:translate-y-0.5 motion-reduce:transform-none">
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
                    <p className="font-sans text-[15px] leading-[1.6] text-[color:var(--ink-deep)]">{TOWN_DETAIL[i]}</p>
                    <Link
                      href={link.href}
                      className="mt-auto pt-4 font-label text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] underline decoration-[color:var(--y)] decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--ink-deep)]"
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

        <p className="mt-10 border-l-4 border-[color:var(--ink-deep)] bg-white px-5 py-4 font-sans text-base font-semibold leading-snug text-[color:var(--ink-deep)] shadow-[0_8px_24px_rgb(30_28_26/0.08)] sm:text-[17px] lg:mt-12">
          {areas.body}
        </p>
      </div>
    </section>
  );
}
