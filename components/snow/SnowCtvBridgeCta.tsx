"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallNow } from "@/components/snow/SnowCallNow";
import { snowBodyDark } from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Compact full-width dark CTA band between consecutive light sections (CTV → Services).
 * Provides tonal contrast per design-system §2 and a conversion beat without a full section-major.
 */
export function SnowCtvBridgeCta() {
  const copy = SNOW.bridgeCta;

  return (
    <section
      id="lock-capacity"
      className="relative isolate overflow-hidden border-y-4 border-[color:var(--y)] band-dark-field view-reveal"
      aria-labelledby="snow-bridge-cta-h2"
      data-accent-family="cta"
      data-accent-zone="ctv-services-bridge"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(105deg,rgb(242_183_5/0.16),transparent_42%,rgb(242_183_5/0.06))]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-1.5 bg-[color:var(--y)]"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="center-right" mode="on-dark" className="z-[1] opacity-[0.1]" />

      <div className="relative z-10 mx-auto flex max-w-[min(100%,var(--max))] flex-col gap-6 px-4 py-8 sm:px-6 sm:py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-10">
        <motion.div
          className="min-w-0 max-w-2xl border-l-4 border-[color:var(--y)] pl-5"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: REVEAL_EASE }}
        >
          <p className="eyebrow text-white">{copy.eyebrow}</p>
          <h2
            id="snow-bridge-cta-h2"
            className="mt-2 font-serif text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl"
          >
            <span className="block">{copy.headingLine1}</span>
            <span className="mt-1 block text-[color:var(--y)]">{copy.headingLine2}</span>
          </h2>
          <p className={`mt-3 max-w-xl ${snowBodyDark}`}>{copy.body}</p>
        </motion.div>

        <motion.div
          className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.12, ease: REVEAL_EASE }}
        >
          <Link
            href={copy.primaryHref}
            className="cta-hero-fill inline-flex min-h-[48px] items-center justify-center px-8 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.12em]"
          >
            {copy.primaryCta}
          </Link>
          <SnowCallNow tone="outline" showLabel={false} />
        </motion.div>
      </div>
    </section>
  );
}
