"use client";

import { useEffect, useRef, useState } from "react";
import { VARIANTS_EVENT, loadReviews, recommendFor, setVerdict, variantKey, type VariantVerdict } from "@/lib/brand/review";

/**
 * "New variant — needs approval" badge with Approve / Reject controls.
 * Rejected dims the whole pane (the nearest [data-tone] element).
 */
export function VariantReview({ code, title, tone }: { code: string; title: string; tone: "light" | "dark" }) {
  const key = variantKey(code, tone);
  const label = `${code} ${title} — ${tone} band`;
  const ref = useRef<HTMLSpanElement>(null);
  const rec = recommendFor(key);
  const [v, setV] = useState<VariantVerdict | undefined>(undefined);

  useEffect(() => {
    const sync = () => setV(loadReviews()[key]);
    sync();
    window.addEventListener(VARIANTS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(VARIANTS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [key]);

  useEffect(() => {
    const pane = ref.current?.closest<HTMLElement>("[data-tone]");
    if (!pane) return;
    if (v) pane.dataset.review = v;
    else delete pane.dataset.review;
  }, [v]);

  const badge =
    v === "approved" ? (
      <span className="bg-[#1f7a3a] px-2 py-1 text-white">Approved ✓</span>
    ) : v === "rejected" ? (
      <span className="bg-[color:var(--glc-ink)] px-2 py-1 text-white">Rejected — won&apos;t be used</span>
    ) : (
      <span className="bg-[color:var(--glc-yellow)] px-2 py-1 text-[color:var(--glc-ink)]">New variant — needs approval</span>
    );

  const btn = (kind: VariantVerdict, text: string, on: string) => (
    <button
      type="button"
      onClick={() => setVerdict(key, kind)}
      aria-pressed={v === kind}
      aria-label={`${text} ${label}`}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1 border-2 px-3 text-[13px] font-bold normal-case tracking-normal ${
        v === kind ? on : "border-[color:var(--glc-ink)] bg-white text-[color:var(--glc-ink)] hover:bg-[color:var(--glc-yellow)]"
      }`}
    >
      {kind === "approved" ? "✓" : "✗"} {text}
    </button>
  );

  return (
    <span ref={ref} data-variant-key={key} data-variant-label={label} className="inline-flex flex-wrap items-center gap-2">
      {badge}
      {btn("approved", "Approve", "border-[#1f7a3a] bg-[#1f7a3a] text-white")}
      {btn("rejected", "Reject", "border-[color:var(--glc-ink)] bg-[color:var(--glc-ink)] text-white")}
      <span className="flex basis-full flex-wrap items-center gap-2 normal-case tracking-normal">
        <span className={`border px-2 py-0.5 text-[12px] font-bold uppercase tracking-[0.06em] ${rec.verdict === "approved" ? "border-[#1f7a3a] bg-white text-[#1f7a3a]" : "border-[#b3261e] bg-white text-[#b3261e]"}`}>
          Claude recommends: {rec.verdict === "approved" ? "approve" : "reject"}
        </span>
        <span className="max-w-[46ch] bg-white/90 px-1 text-[12px] font-normal leading-snug text-[color:var(--glc-ink)]">{rec.reason}</span>
      </span>
    </span>
  );
}
