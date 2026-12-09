import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowH3Base, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";
import { SnowLayers } from "@/components/snow/SnowLayers";

/**
 * Who we serve: positioning for infrastructure-dependent organizations and national-brand
 * sites, with the three operating facts that set the crew apart (cameras, early roll-out,
 * ice maintenance). Clients are described generically; `SNOW.sites.clients` stays empty
 * until a client gives written permission to be named, and nothing renders while it is empty.
 */
export function SnowSites() {
  const { sites } = SNOW;
  const photo = SNOW_HUB_PAGE_IMAGES.proof;

  return (
    <section
      id="sites"
      className="section-major snow-band band-light-drift relative isolate scroll-mt-2 overflow-hidden view-reveal lg:scroll-mt-[72px]"
      aria-labelledby="snow-sites-h2"
    >
      <SnowLayers tone="light" mark="top-right" stack="bottom-left" />
      <div className={snowContainer}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="min-w-0 lg:order-2 lg:col-span-7">
            <SnowSectionHead
              id="snow-sites-h2"
              tone="light"
              eyebrow={sites.eyebrow}
              line1={sites.headingLine1}
              line2={sites.headingLine2}
              lede={sites.body}
            />

            <ul className={`${snowSpace.headToContent} grid gap-4`}>
              {sites.points.map((point) => (
                <li
                  key={point.title}
                  className="border border-[color:var(--ink-deep)]/15 border-l-[6px] border-l-[color:var(--y)] bg-white px-5 py-4"
                >
                  <h3 className={`${snowH3Base} text-[color:var(--ink-deep)]`}>{point.title}</h3>
                  <p className={`${snowSpace.titleToText} ${snowText} text-[color:var(--ink-deep)]`}>{point.text}</p>
                </li>
              ))}
            </ul>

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

          {/* Photo leads on phones (short 16:9), sits beside the copy from lg. No plate: the hero
              panel and service cards are the only plated objects on the page. */}
          <figure className="-order-1 min-w-0 lg:order-1 lg:col-span-5">
            <div className="relative aspect-[16/9] overflow-hidden bg-[color:var(--ink-deep)] lg:aspect-[4/5]">
              <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 1024px) 36vw, 100vw" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
