"use client";

import { useState } from "react";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowInner, snowQuoteBody } from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";

function attributionLine(item: (typeof SNOW.testimonials)[number]) {
  const company = item.company ? ` — ${item.company}` : "";
  return `— ${item.name}, ${item.role}${company}`;
}

export function SnowQuotes() {
  const quotes = SNOW.testimonials;
  const [active, setActive] = useState(0);

  if (quotes.length === 0) {
    return null;
  }

  const item = quotes[active];
  const showPager = quotes.length > 1;

  return (
    <section
      className="section-major snow-band band-light relative overflow-hidden"
      aria-labelledby="snow-quotes-h2"
    >
      <ClaudeLogicWatermark placement="top-right" mode="on-light" />
      <div className={`${snowInner} relative z-10`}>
        <SnowSectionHead
          id="snow-quotes-h2"
          eyebrow={SNOW.quotes.eyebrow}
          heading={SNOW.quotes.heading}
          tone="light"
        />
        <blockquote className="relative mt-10 max-w-3xl border-l-4 border-[color:var(--y)] bg-[color:var(--w)] p-7 sm:p-8">
          <p className={snowQuoteBody}>
            “{item.quote}”
          </p>
          <footer className="mt-6">
            <p className="eyebrow text-ink">{attributionLine(item)}</p>
            <p className="mt-2 font-sans text-xs text-[color:var(--ink-muted)]">{item.source}</p>
          </footer>
        </blockquote>
        {showPager ? (
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 items-center border border-[color:var(--ink-deep)] px-4 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)] disabled:opacity-40"
              onClick={() => setActive((i) => (i - 1 + quotes.length) % quotes.length)}
            >
              Previous
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center bg-[color:var(--ink-deep)] px-4 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
              onClick={() => setActive((i) => (i + 1) % quotes.length)}
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
