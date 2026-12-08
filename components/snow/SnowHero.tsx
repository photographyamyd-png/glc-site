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
      secondarySlot={<SnowCallNow tone="outline" showLabel={false} />}
      content={{
        eyebrow: SNOW.hero.eyebrow,
        titleLine1: SNOW.hero.h1Line1,
        titleLine2: SNOW.hero.h1Line2,
        titleLine3: SNOW.hero.h1Line3,
        lede: SNOW.hero.sub,
        stats: SNOW.stats,
        serviceCoverageLabel: `Service Coverage — ${SNOW.marqueePlaces.slice(0, 4).join(", ")}`,
        serviceBarLabels: SNOW.marqueePlaces,
        primaryCta: { label: SNOW.hero.primaryCta, href: "#quote" },
        secondaryCta: { label: SNOW.hero.secondaryCta, href: `tel:${SNOW.phones.terry.tel}` },
        marqueePhrases: [...SNOW.marqueePlaces, SNOW.hero.ctvBadge],
      }}
    />
  );
}
