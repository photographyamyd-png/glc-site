import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallNow } from "@/components/snow/SnowCallNow";
import { GLHero } from "@/components/ground-level/GLHero";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function SnowHero() {
  return (
    <GLHero
      sectionId="hero"
      headingId="snow-hub-h1"
      imageSrc={SNOW_HUB_PAGE_IMAGES.hero.src}
      imageAlt={SNOW_HUB_PAGE_IMAGES.hero.alt}
      showMarquee
      secondarySlot={<SnowCallNow tone="outline" showLabel={false} showNumbers />}
      primaryCtaNote={SNOW.hero.reassurance}
      badgeSlot={
        <Link
          href="#ctv"
          className="inline-flex min-h-[32px] items-center border border-[color:var(--y)]/70 bg-[rgb(10_12_11/0.55)] px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--y)] transition-colors hover:bg-[color:var(--y)] hover:text-[color:var(--ink-deep)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
        >
          {SNOW.hero.ctvChip}
        </Link>
      }
      content={{
        eyebrow: SNOW.hero.eyebrow,
        titleLine1: SNOW.hero.h1Line1,
        titleLine2: SNOW.hero.h1Line2,
        titleLine3: SNOW.hero.h1Line3,
        lede: SNOW.hero.sub,
        stats: SNOW.stats,
        serviceCoverageLabel: "Service areas",
        serviceCoverageSentence: SNOW.hero.coverageSentence,
        serviceBarLabels: SNOW.marqueePlaces,
        primaryCta: { label: SNOW.hero.primaryCta, href: "#quote" },
        secondaryCta: { label: SNOW.hero.secondaryCta, href: `tel:${SNOW.phones.terry.tel}` },
        marqueePhrases: [...SNOW.marqueePlaces, SNOW.hero.ctvBadge],
      }}
    />
  );
}
