"use client";

import Link from "next/link";
import { useState } from "react";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { ServiceLabImg } from "@/components/ground-level/service-layout-lab/ServiceLabImg";
import { COPY_LAB_CAPABILITY_BENTO, COPY_LAB_CARD_LINK_LABEL, COPY_LAB_SERVICE_GRID_SLUGS } from "@/lib/ground-level/home-copy-lab-content";
import { groundLevelServicesWithCopyLabDescriptions } from "@/lib/ground-level/merge-copy-lab-services";
import { SERVICE_LAYOUT_LAB_ITEMS } from "@/lib/ground-level/service-layout-lab-data";
import type { GroundLevelService } from "@/lib/ground-level/services";
import { getServiceImageAlt } from "@/lib/site/service-images";
import { cn } from "@/lib/utils";

const labBySlug = new Map(SERVICE_LAYOUT_LAB_ITEMS.map((item) => [item.slug, item]));

type ServiceWithImages = GroundLevelService & {
  imageUrl: string;
  fallbackImageUrl: string;
};

function mergeLabImages(services: readonly GroundLevelService[]): ServiceWithImages[] {
  const fallback = SERVICE_LAYOUT_LAB_ITEMS[0];
  return services.map((s) => {
    const lab = labBySlug.get(s.slug);
    return {
      ...s,
      imageUrl: lab?.imageUrl ?? fallback.imageUrl,
      fallbackImageUrl: lab?.fallbackImageUrl ?? fallback.fallbackImageUrl,
    };
  });
}

const c = COPY_LAB_CAPABILITY_BENTO;

/**
 * `#capabilities` — complements `#services` (featured bento): same six lines in registry order,
 * but **field-level** blurbs (`megaBlurb`) and compact thumbs so the band does not repeat the hero card grid.
 */
export function HomeCapabilityBentoSection() {
  const merged = groundLevelServicesWithCopyLabDescriptions();
  const ordered = COPY_LAB_SERVICE_GRID_SLUGS.map((slug) => merged.find((s) => s.slug === slug)).filter(
    (s): s is GroundLevelService => Boolean(s),
  );
  const withImages = mergeLabImages(ordered);
  const [active, setActive] = useState(0);

  return (
    <section
      id="capabilities"
      className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden view-reveal"
      aria-labelledby="capabilities-bento-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(250_250_250),rgb(255_255_255))]"
        aria-hidden
      />
      {/* S4 fix (Amy, 2026-12-09): background graphic so the white band is not plain — survey grid + yellow glow. */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(rgb(30_28_26/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(30_28_26/0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(90deg,transparent,black_30%,black_70%,transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[720px] bg-[radial-gradient(closest-side,rgb(242_183_5/0.14),transparent)]"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="bottom-left" className="opacity-[0.06]" />
      <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 sm:px-6">
        <div className="max-w-2xl border-l-4 border-[color:var(--y)] pl-5">
          <p className="eyebrow text-ink">{c.eyebrow}</p>
          <h2
            id="capabilities-bento-heading"
            className="mt-3 font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {c.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.72] text-[color:var(--text-600)] sm:text-base">{c.intro}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
        <ul className="list-none space-y-3 sm:space-y-4">
          {withImages.map((item, i) => (
            <li key={item.slug}>
              <Link
                href={`/services/${item.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group relative flex gap-4 overflow-hidden border border-[color:var(--g200)] bg-white/90 p-4 before:absolute before:inset-y-0 before:left-0 before:w-1 before:origin-bottom before:scale-y-0 before:bg-[color:var(--y)] before:transition-transform before:duration-300 hover:before:scale-y-100 focus-visible:before:scale-y-100 shadow-[0_8px_24px_rgb(0_0_0/0.06)] outline-none transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  "sm:gap-6 sm:p-5",
                  "hover:-translate-y-0.5 hover:border-[color:var(--y)]/45 hover:shadow-[0_14px_36px_rgb(0_0_0/0.1)] focus-visible:ring-2 focus-visible:ring-[color:var(--y)] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
                  "motion-reduce:transform-none motion-reduce:hover:transform-none",
                )}
              >
                <div className="relative h-[4.5rem] w-[6.5rem] shrink-0 overflow-hidden border border-[color:var(--g200)] sm:h-[5.25rem] sm:w-[7.75rem]">
                  <ServiceLabImg
                    src={item.imageUrl}
                    fallbackSrc={item.fallbackImageUrl}
                    alt={getServiceImageAlt(item.slug)}
                    sizes="(max-width:640px)104px,124px"
                    className="h-full w-full object-cover opacity-95 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-base font-bold uppercase leading-snug tracking-[0.04em] text-ink sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-[color:var(--text-600)] sm:line-clamp-2 sm:text-[15px]">
                    {item.megaBlurb}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--y)] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
                    {COPY_LAB_CARD_LINK_LABEL}
                  </span>
                </div>
                <span className="pointer-events-none absolute right-3 top-2 select-none font-serif text-[44px] font-bold leading-none text-[rgb(30_28_26/0.06)] transition-colors duration-300 group-hover:text-[color:var(--y)]/35" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* Desktop: dark photo panel follows the row you point at. */}
        <div className="sticky top-[calc(var(--header)+24px)] hidden aspect-[4/5] overflow-hidden border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] shadow-[0_24px_60px_rgb(0_0_0/0.18)] lg:block" aria-hidden>
          {withImages.map((item, i) => (
            <div key={item.slug} className={cn("absolute inset-0 transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")}>
              <ServiceLabImg src={item.imageUrl} fallbackSrc={item.fallbackImageUrl} alt="" sizes="480px" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.82)] via-[rgb(0_0_0/0.2)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-serif text-[64px] font-bold leading-none text-white/15">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 font-serif text-2xl font-bold uppercase leading-tight text-white">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
