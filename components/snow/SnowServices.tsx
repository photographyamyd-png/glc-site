import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const SERVICE_IMAGES: Record<(typeof SNOW.services.items)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.services;

/**
 * Six services as one tight grid of tactile cards. Each card sits on the brand's yellow offset
 * plate (the hero's CTV device); on hover/press the card lifts off the plate. The whole card is
 * one link to the quote form.
 */
function ServiceCard({ item, index }: { item: (typeof SNOW.services.items)[number]; index: number }) {
  const media = SERVICE_IMAGES[item.image];
  const num = String(index + 1).padStart(2, "0");

  return (
    <li className="group relative pb-2 pr-2">
      <div
        className="absolute bottom-0 left-2 right-0 top-2 bg-[color:var(--y)] transition-opacity duration-200"
        aria-hidden
      />
      <article className="relative flex h-full flex-col border border-[color:var(--ink-deep)]/15 bg-white shadow-[0_10px_30px_rgb(30_28_26/0.10)] transition-transform duration-200 ease-[var(--ease)] group-hover:-translate-x-1 group-hover:-translate-y-1 group-active:translate-x-0.5 group-active:translate-y-0.5 motion-reduce:transform-none">
        <div className="relative aspect-[16/10] overflow-hidden bg-[color:var(--ink-deep)]">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.55)] via-transparent to-transparent" aria-hidden />
          <span className="absolute left-0 top-0 bg-[color:var(--ink-deep)] px-3 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--y)]">
            {item.badge}
          </span>
        </div>

        {/* Number block straddles the photo edge. */}
        <div className="relative z-[1] h-0">
          <span
            className="absolute -top-6 left-5 flex size-12 items-center justify-center bg-[color:var(--y)] font-serif text-xl font-bold text-[color:var(--ink-deep)] shadow-[0_6px_16px_rgb(0_0_0/0.25)] sm:left-6"
            aria-hidden
          >
            {num}
          </span>
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-9 sm:px-6">
          <h3 className="font-serif text-[1.375rem] font-bold uppercase leading-[1.1] tracking-[0.01em] text-[color:var(--ink-deep)] sm:text-2xl">
            {item.title}
          </h3>
          <p className="mt-2 font-sans text-[15px] leading-[1.6] text-[color:var(--ink-deep)]/85">{item.support}</p>
          <Link
            href={SNOW.sectionCta.href}
            className="mt-auto pt-4 font-label text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] underline decoration-[color:var(--y)] decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--ink-deep)]"
          >
            {SNOW.pageNavCta.label}
            <span className="sr-only">: {item.title}</span>
          </Link>
        </div>
      </article>
    </li>
  );
}

export function SnowServices() {
  return (
    <section
      id="services"
      className="section-major snow-band band-light relative scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-services-h2"
    >
      <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="border-l-4 border-[color:var(--y)] pl-5">
            <p className="eyebrow text-ink">{SNOW.services.eyebrow}</p>
            <h2
              id="snow-services-h2"
              className="mt-2 max-w-[16ch] font-serif text-[clamp(2.25rem,8vw,4rem)] font-bold uppercase leading-[0.95] tracking-tight text-[color:var(--ink-deep)]"
            >
              {SNOW.services.heading}
            </h2>
          </div>
          <p className="max-w-sm font-sans text-lg leading-snug text-[color:var(--ink-deep)] lg:pb-1 lg:text-right">
            {SNOW.services.subheading}
          </p>
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {SNOW.services.items.map((item, i) => (
            <ServiceCard key={item.title} item={item} index={i} />
          ))}
        </ul>

        {/* CTA lives in a solid ink strip, not floating in empty space. */}
        <div className="mt-10 flex flex-col gap-4 border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:mt-12">
          <p className="font-serif text-lg font-bold uppercase leading-tight tracking-[0.02em] text-white sm:text-xl">
            {SNOW.alsoServing}
          </p>
          <Link
            href={SNOW.sectionCta.href}
            className="cta-hero-fill inline-flex min-h-[52px] shrink-0 items-center justify-center px-8 text-center text-xs font-semibold uppercase tracking-[0.12em]"
          >
            {SNOW.sectionCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
