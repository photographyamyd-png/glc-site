import Image from "next/image";
import Link from "next/link";
import { SnowLocationJsonLd } from "@/components/seo/SnowLocationJsonLd";
import { SnowCallNow } from "@/components/snow/SnowCallNow";
import { SnowFaqAccordion } from "@/components/snow/SnowFaqAccordion";
import { snowBodyDark, snowBodyLight } from "@/components/snow/snow-ui";
import { SNOW_MEDIA } from "@/lib/site/snow-removal-media";
import { SNOW_LOCATION_BARRIE } from "@/lib/site/snow-location-barrie-content";
import { SNOW_LOCATION_ORILLIA } from "@/lib/site/snow-location-orillia-content";
import type { GeoLocationDef } from "@/lib/site/geo-locations";

const BY_SLUG = {
  "commercial-snow-removal-orillia-ontario": SNOW_LOCATION_ORILLIA,
  "commercial-snow-removal-barrie-ontario": SNOW_LOCATION_BARRIE,
} as const;

/** Each town page gets its own hero photo (the hub uses neither). */
const HERO_BY_SLUG = {
  "commercial-snow-removal-orillia-ontario": SNOW_MEDIA.hubDefault,
  "commercial-snow-removal-barrie-ontario": SNOW_MEDIA.apartmentLot,
} as const;

export function isFeaturedSnowLocation(
  slug: string,
): slug is keyof typeof BY_SLUG {
  return slug in BY_SLUG;
}

export function SnowLocationPage({ location }: { location: GeoLocationDef }) {
  if (!isFeaturedSnowLocation(location.slug)) {
    return null;
  }

  const copy = BY_SLUG[location.slug];
  const heroImage = HERO_BY_SLUG[location.slug];

  return (
    <article>
      <SnowLocationJsonLd location={location} faq={copy.faq} />
      <section className="hero-stage section-major band-dark-field relative min-h-[420px] overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden>
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_45%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_srgb,var(--ink-deep)_88%,transparent)_0%,transparent_70%)]" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 md:px-8 lg:px-20">
          <h1 className="max-w-[640px] font-serif text-[2.5rem] font-bold uppercase leading-tight text-white lg:text-5xl">
            {copy.h1}
          </h1>
          <p className={`mt-5 max-w-[40rem] ${snowBodyDark}`}>{copy.lede}</p>
          <div className="mt-7 max-w-xl">
            <SnowCallNow tone="fill" />
          </div>
        </div>
      </section>

      <section className="section-major band-light py-10 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-20">
          <div className="max-w-3xl space-y-4">
            {copy.body.map((paragraph) => (
              <p key={paragraph} className={snowBodyLight}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services/snow-removal/"
              className="inline-flex min-h-[46px] items-center border-[3px] border-[color:var(--ink-deep)] px-[22px] font-label text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] transition-colors hover:bg-[color:var(--ink-deep)] hover:text-[color:var(--y)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
            >
              Commercial snow removal in Barrie and Orillia
            </Link>
            <Link
              href={copy.sibling.href}
              className="inline-flex min-h-[46px] items-center border-[3px] border-[color:var(--ink-deep)] px-[22px] font-label text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] transition-colors hover:bg-[color:var(--ink-deep)] hover:text-[color:var(--y)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
            >
              {copy.sibling.label}
            </Link>
            <Link
              href="/services/snow-removal/#quote"
              className="cta-hero-fill inline-flex min-h-[46px] items-center px-6 text-xs font-semibold uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
            >
              Get a free quote
            </Link>
          </div>
        </div>
      </section>

      <section className="section-major band-light-drift py-10 lg:py-16" aria-labelledby="snow-location-faq">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-20">
          <h2
            id="snow-location-faq"
            className="font-serif text-3xl font-bold uppercase tracking-tight text-[color:var(--ink-deep)]"
          >
            Quick answers
          </h2>
          <div className="mt-8 max-w-[920px]">
            <SnowFaqAccordion items={copy.faq} name="snow-location-faq" />
          </div>
        </div>
      </section>
    </article>
  );
}
