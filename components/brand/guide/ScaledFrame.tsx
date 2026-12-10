"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Shows a live route in an iframe at a real device width (1440 or 390), scaled down to fit its
 * column, so the real page (header, video, reveals, hovers) runs exactly as on the site.
 * Never wider than its container, so the guide never scrolls sideways.
 */
export function ScaledFrame({ src, title, width = 1440, height = 900 }: { src: string; title: string; width?: number; height?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={box} className="w-full min-w-0">
      <div className="relative overflow-hidden border border-[color:var(--glc-line)] bg-white" style={{ height: height * scale }}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="absolute left-0 top-0 origin-top-left border-0"
          style={{ width, height, transform: `scale(${scale})` }}
        />
      </div>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 text-[12px] text-[color:var(--glc-muted-light)]">
        <span className="font-mono">
          {src} · {width}px wide · {Math.round(scale * 100)}%
        </span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="glc-link">
          Open full page
        </a>
      </p>
    </div>
  );
}
