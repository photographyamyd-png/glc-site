/** Slug list for 301ing thin snow sub-service URLs to the hub. Keep in sync with `SNOW_SUB_SERVICES` in registry.ts. */
export const SNOW_SUBSERVICE_SLUGS = [
  "commercial-parking-lot-snow-plowing-barrie",
  "industrial-snow-removal-simcoe-county",
  "commercial-ice-management-deicing-simcoe-county",
  "247-emergency-snow-removal-barrie",
  "commercial-snow-hauling-removal-simcoe-county",
  "retail-plaza-snow-removal-barrie",
  "property-management-snow-removal-contracts",
  "office-building-corporate-campus-snow-removal-barrie",
] as const;

export type SnowSubserviceSlug = (typeof SNOW_SUBSERVICE_SLUGS)[number];

export const SNOW_HUB_PATH = "/services/snow-removal/";

/** Hub tile hashes for each redirected sub-service (preserves deep-link intent). */
export const SNOW_SUBSERVICE_HUB_HASH: Record<SnowSubserviceSlug, string> = {
  "commercial-parking-lot-snow-plowing-barrie": "#snow-service-01",
  "retail-plaza-snow-removal-barrie": "#snow-service-01",
  "commercial-ice-management-deicing-simcoe-county": "#snow-service-02",
  "commercial-snow-hauling-removal-simcoe-county": "#snow-service-03",
  "247-emergency-snow-removal-barrie": "#snow-service-04",
  "industrial-snow-removal-simcoe-county": "#snow-service-05",
  "property-management-snow-removal-contracts": "#snow-service-06",
  "office-building-corporate-campus-snow-removal-barrie": "#snow-service-06",
};

export function snowSubserviceRedirectDestination(slug: SnowSubserviceSlug): string {
  return `${SNOW_HUB_PATH}${SNOW_SUBSERVICE_HUB_HASH[slug]}`;
}
