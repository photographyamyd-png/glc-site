import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { SnowIcon } from "@/components/snow/SnowIcon";
import {
  snowBtn,
  snowCardGlass,
  snowCardLight,
  snowCardTitle3,
  snowContainer,
  snowIconBadge,
  snowIconChipDark,
  snowSpace,
  snowText,
} from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const SERVICE_IMAGES: Record<(typeof SNOW.services.items)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.services;

type Service = (typeof SNOW.services.items)[number];

const stretched =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--y)]";

/** Photo tile with an ink caption bar (badge line + title), support copy underneath. */
function ServiceTile({ item }: { item: Service }) {
  const media = SERVICE_IMAGES[item.image];
  return (
    <li className={`group relative flex flex-col ${snowCardLight}`}>
      <div className="relative aspect-[2/1] overflow-hidden bg-[color:var(--ink-deep)] md:aspect-[16/10]">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
        />
        <span className={`absolute left-4 top-4 ${snowIconBadge} size-11`}>
          <SnowIcon name={item.icon} className="size-5" />
        </span>
      </div>
      <div className="border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-5 py-4">
        <p className="eyebrow text-[color:var(--y)]">{item.badge}</p>
        <h3 className="mt-1 font-serif text-xl font-bold uppercase leading-tight tracking-[0.02em] text-white sm:text-2xl">
          <Link href={SNOW.sectionCta.href} className={stretched}>
            {item.title}
            <span className="sr-only">: get a quote</span>
          </Link>
        </h3>
      </div>
      <p className={`px-5 py-5 ${snowText} text-[color:var(--ink-deep)]/85`}>{item.support}</p>
    </li>
  );
}

/** Glass icon card on the ink panel. */
function ServiceGlassCard({ item }: { item: Service }) {
  return (
    <li className={`group relative flex gap-4 p-5 sm:p-6 ${snowCardGlass}`}>
      <span className={snowIconChipDark}>
        <SnowIcon name={item.icon} />
      </span>
      <div className="min-w-0">
        <p className="eyebrow text-[color:var(--y)]">{item.badge}</p>
        <h3 className={`mt-1 ${snowCardTitle3} text-white`}>
          <Link href={SNOW.sectionCta.href} className={stretched}>
            {item.title}
            <span className="sr-only">: get a quote</span>
          </Link>
        </h3>
        <p className={`mt-1.5 ${snowText} text-white/80`}>{item.support}</p>
      </div>
    </li>
  );
}

/**
 * What we do. Rule of three, twice: three photo tiles with caption bars for the core work,
 * then an ink panel (photo-textured) holding three glass cards for the always-on promises.
 */
export function SnowServices() {
  const { services } = SNOW;
  const core = services.items.slice(0, 3);
  const promises = services.items.slice(3);
  return (
    <section
      id="services"
      className="section-major snow-band band-light relative scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-services-h2"
    >
      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-services-h2"
          tone="light"
          align="center"
          eyebrow={services.eyebrow}
          line1={services.headingLine1}
          line2={services.headingLine2}
          lede={services.subheading}
        />

        <ul className={`${snowSpace.headToContent} grid gap-6 md:grid-cols-3 lg:gap-8`}>
          {core.map((item) => (
            <ServiceTile key={item.title} item={item} />
          ))}
        </ul>

        <div className={`${snowSpace.contentToCta} relative isolate overflow-hidden bg-[color:var(--ink-deep)] px-5 py-8 sm:px-8 lg:px-10 lg:py-10`}>
          <Image
            src={SNOW_HUB_PAGE_IMAGES.services.emergency.src}
            alt=""
            fill
            className="-z-10 object-cover opacity-25"
            sizes="100vw"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgb(10_12_11/0.95)_0%,rgb(10_12_11/0.8)_60%,rgb(10_12_11/0.65)_100%)]" aria-hidden />
          <span className="absolute inset-x-0 top-0 h-1 bg-[color:var(--y)]" aria-hidden />
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {promises.map((item) => (
              <ServiceGlassCard key={item.title} item={item} />
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-lg font-bold uppercase leading-tight tracking-[0.02em] text-white sm:text-xl">
              {SNOW.alsoServing}
            </p>
            <Link href={SNOW.sectionCta.href} className={`${snowBtn.primaryMd} shrink-0`}>
              {SNOW.sectionCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
