"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function CtvVideo({ variant = "framed" }: { variant?: "framed" | "cinema" }) {
  const [playing, setPlaying] = useState(false);

  const play = useCallback(() => {
    setPlaying(true);
  }, []);

  const player = (
    <div
      className={
        variant === "cinema"
          ? "absolute inset-0 overflow-hidden bg-[color:var(--ink-deep)]"
          : "relative aspect-video w-full overflow-hidden bg-[color:var(--ink-deep)]"
      }
    >
      {playing ? (
        <iframe
          title={`${ctvSnowFeature.segmentTitle} — ${SNOW.ctv.heading}`}
          src={`${ctvSnowFeature.segmentEmbedSrc}?autoplay=1`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <>
          <Image
            src={SNOW_HUB_PAGE_IMAGES.ctvPoster.src}
            alt={SNOW_HUB_PAGE_IMAGES.ctvPoster.alt}
            fill
            className="object-cover object-center transition-[transform] duration-500 ease-[var(--ease)] hover:scale-[1.03] motion-reduce:hover:scale-100"
            sizes={variant === "cinema" ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 660px, 100vw"}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.62)] via-[rgb(10_12_11/0.12)] to-[rgb(10_12_11/0.18)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-3 top-3 z-[2] border border-[color:var(--y)] bg-[rgb(10_12_11/0.88)] px-2.5 py-1.5 sm:left-4 sm:top-4"
            aria-hidden
          >
            <p className="font-label text-[9px] font-semibold uppercase tracking-[0.16em] text-[color:var(--y)]">
              Media alert
            </p>
          </div>
          <div className="pointer-events-none absolute right-3 top-3 z-[2] hidden max-w-[16rem] text-right text-white drop-shadow sm:right-4 sm:top-4 sm:block">
            <p className="font-serif text-xs font-bold uppercase leading-tight tracking-[0.06em] sm:text-sm">
              {ctvSnowFeature.posterKicker}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-white/85">{ctvSnowFeature.posterKickerSub}</p>
          </div>
          <button
            type="button"
            onClick={play}
            aria-label="Play CTV News Barrie segment"
            className="absolute inset-0 z-[3] flex flex-col items-center justify-center gap-3 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
          >
            <span className="flex size-[4.5rem] items-center justify-center bg-[color:var(--y)] text-[color:var(--ink-deep)] shadow-[0_16px_40px_rgb(0_0_0/0.4)] ring-2 ring-white sm:size-20">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-1">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="eyebrow text-white">Play segment</span>
          </button>
        </>
      )}
      <p className="pointer-events-none absolute bottom-0 left-0 z-[4] flex h-11 w-[min(100%,320px)] items-center bg-[#C8102E] px-3 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
        CTV NEWS BARRIE | {SNOW.ctv.date}
      </p>
    </div>
  );

  if (variant === "cinema") {
    return player;
  }

  return (
    <div className="relative w-full max-w-[678px] pb-[18px] pr-[18px]">
      <div className="absolute top-[18px] right-0 bottom-0 left-[18px] bg-[color:var(--y)]" aria-hidden />
      <div className="relative">{player}</div>
    </div>
  );
}
