import { GlcStackLines } from "@/components/design-library/GlcLayers";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowH3Base, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const SERVICE_IMAGES: Record<(typeof SNOW.services.items)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.services;

/**
 * Six services. Phones: compact rows (thumbnail + text) so the section stays short.
 * From sm: photo cards on the brand's yellow offset plate. The whole card links to the quote form.
 */
function ServiceCard({ item }: { item: (typeof SNOW.services.items)[number] }) {
  const media = SERVICE_IMAGES[item.image];

  return (
    <li className="group relative sm:pb-2 sm:pr-2">
      <div className="absolute bottom-0 left-2 right-0 top-2 hidden bg-[color:var(--y)] sm:block" aria-hidden />
      <article className="relative grid h-full grid-cols-[104px_1fr] border border-[color:var(--ink-deep)]/15 bg-white transition-transform duration-200 ease-[var(--ease)] sm:flex sm:flex-col sm:group-hover:-translate-x-1 sm:group-hover:-translate-y-1 motion-reduce:transform-none">
        <div className="relative min-h-[120px] overflow-hidden bg-[color:var(--ink-deep)] sm:aspect-[16/10] sm:min-h-0">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 104px"
          />
          <span className="absolute left-0 top-0 hidden bg-[color:var(--ink-deep)] px-3 py-2 font-label text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--y)] sm:block">
            {item.badge}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col border-l-4 border-[color:var(--y)] px-4 py-4 sm:border-l-0 sm:border-t-4 sm:px-6 sm:py-5">
          <h3 className={`${snowH3Base} text-[color:var(--ink-deep)]`}>
            <Link
              href={SNOW.sectionCta.href}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--ink-deep)]"
            >
              {item.title}
              <span className="sr-only">: get a quote</span>
            </Link>
          </h3>
          <p className={`${snowSpace.titleToText} ${snowText} text-[color:var(--ink-deep)]`}>{item.support}</p>
        </div>
      </article>
    </li>
  );
}

export function SnowServices() {
  const { services } = SNOW;
  return (
    <section
      id="services"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-services-h2"
    >
      {/* Light-band layers, as on the live service pages: warm yellow wash, GLC mark, stack lines. */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(242_183_5/0.12),rgb(255_255_255/0)_42%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_15%_0%,rgb(242_183_5/0.18),transparent_55%)]" aria-hidden />
      <ClaudeLogicWatermark placement="top-right" mode="default" className="-z-10 opacity-[0.12]" />
      <GlcStackLines tone="light" className="-z-10 -left-24 top-24 -rotate-[14deg] hidden opacity-70 lg:block" />
      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-services-h2"
          tone="light"
          eyebrow={services.eyebrow}
          line1={services.headingLine1}
          line2={services.headingLine2}
          lede={services.subheading}
        />

        <ul className={`${snowSpace.headToContent} grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8`}>
          {services.items.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </ul>

        <div className={`${snowSpace.contentToCta} flex flex-col gap-4 border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8`}>
          <p className="font-serif text-lg font-bold uppercase leading-tight tracking-[0.02em] text-white sm:text-xl">
            {SNOW.alsoServing}
          </p>
          <Link href={SNOW.sectionCta.href} className={`${snowBtn.primaryMd} shrink-0`}>
            {SNOW.sectionCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
