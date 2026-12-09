import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowIcon } from "@/components/snow/SnowIcon";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import {
  snowBtn,
  snowCardLight,
  snowCardTitle3,
  snowContainer,
  snowIconBadge,
  snowSpace,
  snowText,
} from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

/**
 * Who we serve.
 * Layer 1: three differentiator cards (cameras, early roll-out, ice maintenance) straddle the
 *          hero's bottom edge, half on the dark video, half on this light band.
 * Layer 2: rule-of-3 split: copy | photo | stacked audience cards with icons.
 * Clients are described generically; `SNOW.sites.clients` renders nothing while empty.
 */
export function SnowSites() {
  const { sites } = SNOW;
  const photo = SNOW_HUB_PAGE_IMAGES.proof;

  return (
    <section
      id="sites"
      className="section-major snow-band band-light-drift relative z-20 scroll-mt-2 lg:scroll-mt-[72px]"
      aria-labelledby="snow-sites-h2"
    >
      <div className={`${snowContainer} pt-0!`}>
        {/* Straddling differentiators */}
        <ul className="relative -mt-20 grid gap-4 md:grid-cols-3 lg:-mt-24 lg:gap-6">
          {sites.points.map((point) => (
            <li key={point.title} className={`${snowCardLight} relative flex gap-4 p-5 md:flex-col md:gap-0 md:p-6 lg:p-7`}>
              <span className="absolute inset-x-0 top-0 h-1 bg-[color:var(--y)]" aria-hidden />
              <span className={snowIconBadge}>
                <SnowIcon name={point.icon} />
              </span>
              <div className="min-w-0 md:mt-5">
                <h3 className={`${snowCardTitle3} text-[color:var(--ink-deep)]`}>{point.title}</h3>
                <p className={`${snowSpace.titleToText} ${snowText} text-[color:var(--ink-deep)]/80`}>{point.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={`${snowSpace.headToContent} grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10`}>
          <div className="min-w-0 lg:col-span-5">
            <SnowSectionHead
              id="snow-sites-h2"
              tone="light"
              eyebrow={sites.eyebrow}
              line1={sites.headingLine1}
              line2={sites.headingLine2}
              lede={sites.body}
            />

            {sites.clients.length > 0 ? (
              <ul className={`${snowSpace.headToContent} flex flex-wrap items-center gap-x-8 gap-y-4`} aria-label="Organizations we serve">
                {sites.clients.map((client) => (
                  <li key={client.name}>
                    {client.logoSrc ? (
                      <Image src={client.logoSrc} alt={client.name} width={140} height={56} className="h-12 w-auto object-contain" />
                    ) : (
                      <span className="font-label text-sm font-semibold uppercase tracking-[0.1em] text-[color:var(--ink-deep)]">
                        {client.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className={snowSpace.contentToCta}>
              <Link href="#quote" className={`${snowBtn.primaryMd} w-full sm:w-auto`}>
                {sites.cta}
              </Link>
            </div>
          </div>

          <figure className="hidden min-w-0 lg:col-span-3 lg:block">
            <div className="relative aspect-[16/10] overflow-hidden bg-[color:var(--ink-deep)] shadow-[0_24px_50px_rgb(30_28_26/0.25)] lg:aspect-[3/5]">
              <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 1024px) 24vw, 100vw" />
              <span className="absolute inset-x-0 bottom-0 h-1 bg-[color:var(--y)]" aria-hidden />
            </div>
          </figure>

          <ul className="grid min-w-0 gap-4 lg:col-span-4">
            {sites.audiences.map((a) => (
              <li key={a.title} className={`${snowCardLight} flex gap-4 p-5`}>
                <span className="flex size-11 shrink-0 items-center justify-center bg-[color:var(--ink-deep)] text-[color:var(--y)]">
                  <SnowIcon name={a.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className={`${snowCardTitle3} text-[color:var(--ink-deep)]`}>{a.title}</h3>
                  <p className={`mt-1 ${snowText} text-[color:var(--ink-deep)]/80`}>{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
