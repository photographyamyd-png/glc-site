import { describe, expect, it } from "vitest";
import {
  assertSnowHubPageImagesUnique,
  SNOW_HUB_CTV_POSTER,
  SNOW_HUB_PAGE_IMAGES,
} from "@/lib/site/snow-removal-media";

describe("snow hub page imagery", () => {
  it("uses a unique src for every visible hub raster slot including CTV poster", () => {
    expect(() => assertSnowHubPageImagesUnique()).not.toThrow();

    const srcs = [
      SNOW_HUB_PAGE_IMAGES.hero.src,
      SNOW_HUB_PAGE_IMAGES.steps.src,
      SNOW_HUB_PAGE_IMAGES.areasFeature.src,
      SNOW_HUB_PAGE_IMAGES.faq.src,
      SNOW_HUB_PAGE_IMAGES.proof.src,
      SNOW_HUB_PAGE_IMAGES.quote.src,
      ...Object.values(SNOW_HUB_PAGE_IMAGES.services).map((r) => r.src),
      ...Object.values(SNOW_HUB_PAGE_IMAGES.areas).map((r) => r.src),
      SNOW_HUB_CTV_POSTER.src,
    ];

    expect(srcs).toHaveLength(18);
    expect(new Set(srcs).size).toBe(18);
  });
});
