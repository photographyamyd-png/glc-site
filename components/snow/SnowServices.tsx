"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCallback, useState, type MouseEvent } from "react";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import {
  snowBodyCompactDark,
  snowBodyLight,
  snowBodyMuted,
  snowCardTitle,
} from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { SNOW_HUB_PAGE_IMAGES, type SnowHubRaster } from "@/lib/site/snow-removal-media";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
const TILE_SCROLL_MT = "scroll-mt-[calc(var(--header)+88px)]";
const YELLOW_THREAD_VERTICAL =
  "pointer-events-none absolute left-[19px] top-2 bottom-2 z-0 w-[2px] bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--y)_70%,transparent)_10%,color-mix(in_srgb,var(--y)_70%,transparent)_90%,transparent)] lg:hidden";

const SERVICE_IMAGES: Record<(typeof SNOW.services.items)[number]["image"], SnowHubRaster> =
  SNOW_HUB_PAGE_IMAGES.services;

const BENTO = [
  { grid: "lg:col-span-4 lg:row-span-2 lg:row-start-1 lg:col-start-1", variant: "hero" as const },
  { grid: "lg:col-span-2 lg:row-span-1 lg:row-start-1 lg:col-start-5", variant: "satellite" as const },
  { grid: "lg:col-span-2 lg:row-span-1 lg:row-start-2 lg:col-start-5", variant: "satellite" as const },
  { grid: "lg:col-span-2 lg:row-span-1 lg:row-start-3 lg:col-start-1", variant: "satellite" as const },
  { grid: "lg:col-span-2 lg:row-span-1 lg:row-start-3 lg:col-start-3", variant: "satellite" as const },
  { grid: "lg:col-span-2 lg:row-span-1 lg:row-start-3 lg:col-start-5", variant: "satellite" as const },
] as const;

function StepNode({ index }: { index: number }) {
  return (
    <span
      className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-transparent bg-[color:var(--ink-deep)] font-serif text-sm font-bold text-white shadow-[0_0_0_4px_rgb(255_255_255/0.92)] transition-[background,border-color,transform] duration-300 ease-[var(--ease)] group-hover:border-[color:var(--y)] group-hover:bg-[color:var(--y)] group-hover:text-[color:var(--ink-deep)]"
      aria-hidden
    >
      {String(index).padStart(2, "0")}
    </span>
  );
}

function SnowServiceTile({
  item,
  step,
  gridClassName,
  variant,
  revealDelayMs,
}: {
  item: (typeof SNOW.services.items)[number];
  step: number;
  gridClassName: string;
  variant: "hero" | "satellite";
  revealDelayMs: number;
}) {
  const media = SERVICE_IMAGES[item.image];
  const num = String(step).padStart(2, "0");
  const isHero = variant === "hero";
  const tileId = `snow-service-${num}`;

  return (
    <motion.figure
      id={tileId}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: revealDelayMs / 1000, ease: REVEAL_EASE }}
      className={`card group relative flex min-h-[280px] min-w-0 flex-1 flex-col overflow-hidden border border-[color:var(--g200)] bg-[color:var(--ink-deep)] text-left shadow-[0_8px_28px_rgb(0_0_0/0.1)] transition-[box-shadow,transform,border-color] duration-300 ease-[var(--ease)] max-lg:hover:-translate-y-0.5 max-lg:hover:shadow-[0_20px_48px_rgb(0_0_0/0.16)] lg:min-w-0 lg:flex-none lg:hover:-translate-y-0 lg:hover:border-[color:var(--y)]/45 lg:hover:shadow-[0_16px_40px_rgb(0_0_0/0.14)] ${
        isHero ? "lg:min-h-[500px]" : "lg:min-h-[340px]"
      } motion-reduce:transform-none motion-reduce:hover:transform-none ${gridClassName} ${TILE_SCROLL_MT}`}
    >
      <span
        className="card__num pointer-events-none absolute right-3 top-3 z-[4] select-none font-serif text-[clamp(52px,12vw,64px)] font-bold leading-none tracking-[-0.04em] text-white/[0.11] transition-colors duration-300 ease-[var(--ease)] group-hover:text-[color:var(--y)]/30 sm:right-4 sm:top-4"
        aria-hidden
      >
        {num}
      </span>

      <div className="card__media pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <Image
          src={media.src}
          alt={media.alt}
          fill
          className="object-cover opacity-95 transition-[transform] duration-500 ease-[var(--ease)] group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
          sizes={isHero ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 400px, 100vw"}
        />
      </div>

      <div className="card__overlay card__overlay--read pointer-events-none absolute inset-0 z-[2] bg-[rgb(0_0_0/0.32)]" aria-hidden />
      <div
        className="card__overlay card__overlay--read pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[rgb(0_0_0/0.78)] via-[rgb(0_0_0/0.28)] to-transparent"
        aria-hidden
      />
      <div
        className="card__overlay card__overlay--solid pointer-events-none absolute inset-0 z-[2] bg-black opacity-0 transition-opacity duration-300 ease-[var(--ease)] group-hover:opacity-100 motion-reduce:transition-none"
        aria-hidden
      />

      <figcaption className="relative z-[3] mt-auto flex flex-col px-6 py-7 sm:px-8 sm:py-8">
        <h3 className={`card__title ${snowCardTitle}`}>{item.title}</h3>
        <p className={`card__support mt-2 ${snowBodyCompactDark}`}>{item.support}</p>
        <p className="card__link mt-5 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--y)] transition-[transform,color] duration-300 ease-[var(--ease)] group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
          {item.badge}
        </p>
      </figcaption>
    </motion.figure>
  );
}

export function SnowServices() {
  const items = SNOW.services.items;
  const [selected, setSelected] = useState(0);

  const onShortcutClick = useCallback((e: MouseEvent<HTMLAnchorElement>, index: number) => {
    const id = `snow-service-${String(index + 1).padStart(2, "0")}`;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setSelected(index);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    history.replaceState(null, "", `#${id}`);
  }, []);

  return (
    <section
      className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden view-reveal"
      aria-labelledby="snow-services-h2"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(250_250_250),rgb(255_255_255))]"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="top-left" className="opacity-[0.07]" />

      <div className="relative z-10 mx-auto max-w-[min(100%,var(--max))] px-4 sm:px-6">
        <div className="max-w-2xl border-l-4 border-[color:var(--y)] pl-5">
          <p className="eyebrow mb-3 text-ink">{SNOW.services.eyebrow}</p>
          <h2
            id="snow-services-h2"
            className="font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {SNOW.services.heading}
          </h2>
          <p className={`mt-[var(--s7)] ${snowBodyLight}`}>{SNOW.services.subheading}</p>
        </div>

        <nav
          aria-label="Snow service shortcuts"
          className="sticky top-[var(--header)] z-20 -mx-4 mt-10 w-full min-w-0 border-y border-[color:var(--g200)] bg-[color:var(--brand-canvas)]/95 backdrop-blur-sm sm:-mx-6 sm:mt-12"
        >
          <ul className="grid w-full min-w-0 list-none gap-1.5 px-4 py-3 [grid-template-columns:repeat(auto-fit,minmax(min(100%,8.75rem),1fr))] sm:gap-2 sm:px-6">
            {items.map((item, i) => {
              const isSel = selected === i;
              return (
                <li key={item.title} className="min-w-0">
                  <a
                    href={`#snow-service-${String(i + 1).padStart(2, "0")}`}
                    aria-current={isSel ? "true" : undefined}
                    aria-label={`${item.title} — jump to section on this page`}
                    onClick={(e) => onShortcutClick(e, i)}
                    className={`box-border flex min-h-11 w-full items-center justify-center px-2.5 py-2 text-center font-label text-[length:clamp(0.6875rem,0.45rem+1.05vw,0.8125rem)] font-semibold uppercase tracking-[0.08em] transition-[background,color,box-shadow] sm:px-3 sm:tracking-[0.1em] md:px-3.5 ${
                      isSel
                        ? "bg-[color:var(--ink-deep)] text-white shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]"
                        : "border border-[color:var(--g200)] bg-white/80 text-ink hover:border-[color:var(--y)]/45"
                    }`}
                  >
                    <span className="block w-full leading-snug [overflow-wrap:anywhere] line-clamp-2">{item.badge}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative mt-10 sm:mt-12">
          <span className={YELLOW_THREAD_VERTICAL} aria-hidden />
          <div className="flex flex-col gap-6 lg:grid lg:grid-cols-6 lg:grid-rows-3 lg:gap-4">
            {items.map((item, i) => (
              <div key={item.title} className="group relative flex items-stretch gap-4 lg:contents">
                <div className="relative z-10 flex shrink-0 items-start pt-4 lg:hidden">
                  <StepNode index={i + 1} />
                </div>
                <SnowServiceTile
                  item={item}
                  step={i + 1}
                  gridClassName={BENTO[i].grid}
                  variant={BENTO[i].variant}
                  revealDelayMs={i * 70}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Link
            href={SNOW.sectionCta.href}
            className="cta-primary inline-block px-8 py-4 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            {SNOW.sectionCta.label}
          </Link>
          <p className={`mt-4 ${snowBodyMuted}`}>{SNOW.alsoServing}</p>
        </div>
      </div>
    </section>
  );
}
