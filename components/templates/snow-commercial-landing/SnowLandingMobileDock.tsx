"use client";

import Link from "next/link";
import { SNOW_LANDING_FINAL_CTA, SNOW_LANDING_HERO } from "@/lib/site/snow-commercial-landing-data";

/** Fixed mobile conversion dock — large touch targets for storm-phone use. */
export function SnowLandingMobileDock() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--g200)] bg-[rgb(255_255_255/0.97)] p-3 shadow-[0_-12px_40px_rgb(0_0_0/0.14)] backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-[min(100%,var(--max))] gap-2 px-1">
        <Link
          href={SNOW_LANDING_HERO.primaryCta.href}
          className="cta-primary inline-flex min-h-[48px] flex-1 items-center justify-center px-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em]"
        >
          {SNOW_LANDING_HERO.primaryCta.label}
        </Link>
        <a
          href={SNOW_LANDING_FINAL_CTA.phoneHref}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center border-2 border-[color:var(--ink)] bg-white px-3 text-center font-serif text-[11px] font-bold uppercase tracking-[0.08em] text-ink"
        >
          Call storm line
        </a>
      </div>
    </div>
  );
}
