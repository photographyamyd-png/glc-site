"use client";

import Image from "next/image";
import { useState } from "react";
import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";
import { glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Brand video frame (CTV style): poster with play button, loads the YouTube embed on click.
 * One 1px frame only. Overlay text is the plain segment title + date. Red CTV date bar kept.
 */
export function BrandVideoFrame({ t }: { t: Tone }) {
  const [playing, setPlaying] = useState(false);
  const poster = SNOW_HUB_PAGE_IMAGES.ctvPoster;
  return (
    <figure className="min-w-0">
      <div className={`relative aspect-video w-full overflow-hidden border bg-[color:var(--glc-ink)] ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`}>
        {playing ? (
          <iframe
            title={ctvSnowFeature.segmentTitle}
            src={`${ctvSnowFeature.segmentEmbedSrc}?autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <>
            <Image src={poster.src} alt={poster.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.75)] via-[rgb(10_12_11/0.15)] to-[rgb(10_12_11/0.2)]" aria-hidden />
            <p className="pointer-events-none absolute left-3 right-3 top-3 z-[2] max-w-[28rem] sm:left-4 sm:top-4">
              <span className="glc-chip glc-chip--ink">Media</span>
              <span className={`mt-2 hidden ${glc.small} font-medium text-white drop-shadow sm:block`}>{ctvSnowFeature.segmentTitle}</span>
            </p>
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play CTV News Barrie segment"
              className="absolute inset-0 z-[3] flex flex-col items-center justify-center gap-3 focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[3px] focus-visible:outline-[color:var(--glc-yellow)]"
            >
              <span className="grid size-[4.5rem] place-items-center bg-[color:var(--glc-yellow)] text-[color:var(--glc-ink)] shadow-[0_16px_40px_rgb(0_0_0/0.4)] sm:size-20">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="glc-eyebrow text-white">Play segment</span>
            </button>
          </>
        )}
        <p className="pointer-events-none absolute bottom-0 left-0 z-[4] flex h-11 w-[min(100%,320px)] items-center bg-[#C8102E] px-3 font-[family-name:var(--glc-font-condensed)] text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
          CTV News Barrie | Jan 8, 2026
        </p>
      </div>
      <figcaption className={`mt-3 ${glc.small} ${glc.text[t].muted}`}>CTV News Barrie, January 8, 2026: road salt and winter operations in Simcoe County.</figcaption>
    </figure>
  );
}
