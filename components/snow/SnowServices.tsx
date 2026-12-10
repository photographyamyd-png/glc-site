import { GlcStackLines } from "@/components/design-library/GlcLayers";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowSpace } from "@/components/snow/snow-ui";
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
    <li className="group relative">
      <article className="relative grid h-full grid-cols-[104px_1fr] overflow-hidden border border-[color:var(--g200)] bg-white/90 shadow-[0_8px_24px_rgb(0_0_0/0.06)] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:border-[color:var(--y)]/45 group-hover:shadow-[0_14px_36px_rgb(0_0_0/0.1)] sm:flex sm:flex-col motion-reduce:transform-none">
        <div className="relative min-h-[120px] overflow-hidden sm:aspect-[16/10] sm:min-h-0">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 104px"
          />
          <span className="eyebrow absolute left-3 top-3 hidden border border-white/15 bg-[rgb(10_12_11/0.7)] px-2.5 py-1 text-white backdrop-blur-sm sm:inline-block">
            {item.badge}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
          <h3 className="font-serif text-base font-bold uppercase leading-snug tracking-[0.04em] text-ink sm:text-lg">
            <Link
              href={SNOW.sectionCta.href}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--y)]"
            >
              {item.title}
              <span className="sr-only">: get a quote</span>
            </Link>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[color:var(--text-600)] sm:text-[15px]">{item.support}</p>
          <span className="eyebrow mt-3 inline-flex items-center gap-1 text-ink transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
            Get a quote <span className="text-[color:var(--y)]" aria-hidden>&rarr;</span>
          </span>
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

        <ul className={`${snowSpace.headToContent} grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3`}>
          {services.items.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </ul>

        <div className={`${snowSpace.contentToCta} panel-machined flex flex-col gap-4 border border-[color:var(--g200)] bg-white/90 p-4 shadow-[0_8px_24px_rgb(0_0_0/0.06)] sm:flex-row sm:items-center sm:justify-between sm:px-6`}>
          <p className="text-[15px] leading-relaxed text-ink">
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
