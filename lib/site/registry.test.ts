import { describe, expect, it } from "vitest";
import { SERVICE_DETAILS } from "@/lib/site/copy";
import { getIndexablePaths } from "@/lib/site/indexable-urls";
import { PRIMARY_SERVICES, SNOW_SUB_SERVICES } from "@/lib/site/registry";
import {
  SNOW_SUBSERVICE_HUB_HASH,
  SNOW_SUBSERVICE_SLUGS,
  snowSubserviceRedirectDestination,
} from "@/lib/site/snow-subservice-slugs";

describe("service registry integrity", () => {
  it("has detail entries for every primary service slug", () => {
    PRIMARY_SERVICES.forEach((service) => {
      expect(SERVICE_DETAILS[service.slug as keyof typeof SERVICE_DETAILS]).toBeDefined();
    });
  });

  it("points every snow sub-service to a live hub tile", () => {
    SNOW_SUB_SERVICES.forEach((service) => {
      expect(service.moreHref).toMatch(/^\/services\/snow-removal\/#snow-service-0[1-6]$/);
    });
  });

  it("keeps eight snow sub-service slugs as 301 sources, not sitemap URLs", () => {
    expect(SNOW_SUB_SERVICES).toHaveLength(8);
    expect(SNOW_SUB_SERVICES.map((s) => s.slug)).toEqual([...SNOW_SUBSERVICE_SLUGS]);
    const indexable = getIndexablePaths();
    SNOW_SUB_SERVICES.forEach((service) => {
      expect(indexable).not.toContain(`/services/${service.slug}/`);
    });
  });

  it("preserves hub tile hashes on snow sub-service 301 destinations", () => {
    SNOW_SUB_SERVICES.forEach((service) => {
      const slug = service.slug as (typeof SNOW_SUBSERVICE_SLUGS)[number];
      expect(snowSubserviceRedirectDestination(slug)).toBe(service.moreHref);
      expect(SNOW_SUBSERVICE_HUB_HASH[slug]).toMatch(/^#snow-service-0[1-6]$/);
    });
  });
});
