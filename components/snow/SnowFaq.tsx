import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowFaqAccordion } from "@/components/snow/SnowFaqAccordion";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function SnowFaq() {
  return (
    <section
      id="faq"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-faq-h2"
    >
      <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header)+88px)]">
            <div className="border-l-4 border-[color:var(--y)] pl-5">
              <p className="eyebrow text-ink">{SNOW.faq.eyebrow}</p>
              <h2
                id="snow-faq-h2"
                className="mt-2 font-serif text-[clamp(2rem,7vw,3.25rem)] font-bold uppercase leading-[0.98] tracking-tight text-[color:var(--ink-deep)]"
              >
                {SNOW.faq.heading}
              </h2>
            </div>

            {/* Yellow offset plate, same device as the hero's CTV still. */}
            <figure className="relative mt-8 hidden pb-3 pr-3 lg:block">
              <div className="absolute bottom-0 left-3 right-0 top-3 bg-[color:var(--y)]" aria-hidden />
              <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--ink-deep)]">
                <Image
                  src={SNOW_HUB_PAGE_IMAGES.faq.src}
                  alt={SNOW_HUB_PAGE_IMAGES.faq.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, 1px"
                />
              </div>
            </figure>

            <Link
              href="#quote"
              className="cta-hero-fill mt-8 hidden min-h-[52px] items-center justify-center px-8 text-center text-xs font-semibold uppercase tracking-[0.12em] lg:inline-flex"
            >
              {SNOW.pageNavCta.label}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8">
          <SnowFaqAccordion items={SNOW.faq.items} name="snow-faq" />
        </div>
      </div>
    </section>
  );
}
