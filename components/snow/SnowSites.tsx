import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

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
      className="section-major snow-band band-light-drift relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-sites-h2"
    >
      <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="min-w-0 lg:order-2 lg:col-span-7">
            <div className="border-l-4 border-[color:var(--y)] pl-5">
              <p className="eyebrow text-ink">{sites.eyebrow}</p>
              <h2
                id="snow-sites-h2"
                className="mt-2 font-serif text-[clamp(2rem,7vw,3.5rem)] font-bold uppercase leading-[1] tracking-tight text-[color:var(--ink-deep)]"
              >
                <span className="block">{sites.headingLine1}</span>{" "}
                <span className="mt-1 block">
                  <span className="bg-[linear-gradient(transparent_58%,var(--y)_58%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                    {sites.headingLine2}
                  </span>
                </span>
              </h2>
            </div>
            <p className="mt-6 max-w-[40rem] font-sans text-[17px] leading-[1.6] text-[color:var(--ink-deep)]">
              {sites.body}
            </p>

            <ul className="mt-8 grid gap-4">
              {sites.points.map((point) => (
                <li
                  key={point.title}
                  className="border border-[color:var(--ink-deep)]/15 border-l-[6px] border-l-[color:var(--y)] bg-white px-5 py-4 shadow-[0_10px_30px_rgb(30_28_26/0.08)]"
                >
                  <h3 className="font-serif text-xl font-bold uppercase leading-tight tracking-tight text-[color:var(--ink-deep)] sm:text-2xl">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[15px] leading-[1.6] text-[color:var(--ink-deep)]">{point.text}</p>
                </li>
              ))}
            </ul>

            {sites.clients.length > 0 ? (
              <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" aria-label="Organizations we serve">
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

            <Link
              href="#quote"
              className="cta-hero-fill mt-8 inline-flex min-h-[52px] w-full items-center justify-center px-8 text-center text-xs font-semibold uppercase tracking-[0.12em] sm:w-auto"
            >
              {sites.cta}
            </Link>
          </div>

          <figure className="min-w-0 lg:order-1 lg:col-span-5">
            <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
              <div className="absolute bottom-0 left-3 right-0 top-3 bg-[color:var(--y)] sm:left-4 sm:top-4" aria-hidden />
              <div className="relative aspect-[4/3] overflow-hidden bg-[color:var(--ink-deep)] lg:aspect-[4/5]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                />
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
