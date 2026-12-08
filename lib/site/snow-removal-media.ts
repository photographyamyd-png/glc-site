/**
 * Snow Removal hub photography and field video — paths under `public/images/services/Snow Removal/`.
 * Hub-used rasters use kebab-case keyword-first filenames; leftover CTV/industrial stills may still
 * contain spaces/punctuation and go through encodeURIComponent.
 */

export type SnowHubRaster = { readonly src: string; readonly alt: string };

export type SnowHubVideo = {
  readonly src: string;
  readonly title: string;
  readonly description?: string;
  /** Optional poster (raster src) shown before play */
  readonly posterSrc?: string;
};

const BASE = "/images/services/Snow%20Removal";
const VIDEOS_BASE = `${BASE}/Videos`;

function snowRaster(filename: string, alt: string): SnowHubRaster {
  return { src: `${BASE}/${encodeURIComponent(filename)}`, alt };
}

function snowVideo(filename: string, title: string, description?: string, posterSrc?: string): SnowHubVideo {
  return {
    src: `${VIDEOS_BASE}/${encodeURIComponent(filename)}`,
    title,
    description,
    posterSrc,
  };
}

/** Long CTV Barrie stills prefix — leftover non-hub files only (5, 6, 8, 9, 10, g, main). */
const CTV_BARRIE_PREFIX =
  "247 snow service Orillia, commercial salting Barrie, commercial snow removal Barrie, emergency snow removal Simcoe., Ground Level Contracting CTV BARRIE";

/** Industrial series prefix — leftover non-hub files only (2, 3). */
const INDUSTRIAL_PREFIX =
  "247 snow service Orillia, commercial salting Barrie, commercial snow removal Barrie, emergency snow removal Simcoe., Ground Level Contracting, industrial";

export const SNOW_MEDIA = {
  /** Canonical hub / registry thumbnail — plow clearing a commercial lot. */
  hubDefault: snowRaster(
    "commercial-snow-removal-barrie-parking-lot-plow-truck.jpg",
    "Ground Level Contracting plow truck clearing a commercial parking lot in Barrie",
  ),
  barrieSnow2: snowRaster(
    "snow-removal-truck-loader-commercial-lot.jpg",
    "Ground Level Contracting snow removal truck and loader staged on a cleared commercial lot in daylight",
  ),
  barrieRemoval2: snowRaster(
    "commercial-salting-plow-truck-barrie.jpg",
    "Ground Level plow truck with a tailgate salt spreader pushing snow across a commercial parking lot",
  ),
  bedrock2: snowRaster(
    "Ground Level Contracting - Excavation, Foundations, Industrial Construction - Barrie, Orilla, Simcoe County - Muskoka Bedrock (2).JPG",
    "Heavy civil equipment and winter operations context on a Ground Level Contracting commercial site",
  ),
  bedrock3: snowRaster(
    "Ground Level Contracting - Excavation, Foundations, Industrial Construction - Barrie, Orilla, Simcoe County - Muskoka Bedrock (3).JPG",
    "Commercial winter site operations with Ground Level Contracting equipment near Barrie Ontario",
  ),
  bedrock6: snowRaster(
    "Ground Level Contracting - Excavation, Foundations, Industrial Construction - Barrie, Orilla, Simcoe County - Muskoka Bedrock (6).JPG",
    "Industrial-scale machinery on a commercial construction and winter services site in Simcoe County",
  ),
  /** Leftover CTV stills not yet renamed (screenshots / unused hub slots). */
  ctvBarrie: (n: number) =>
    snowRaster(
      `${CTV_BARRIE_PREFIX} ${n}.JPG`,
      `Commercial snow operations in Simcoe County — CTV Barrie coverage`,
    ),
  ctvBarrieG: snowRaster(
    `${CTV_BARRIE_PREFIX} g.JPG`,
    "Ground Level Contracting commercial snow fleet during winter operations — press coverage still",
  ),
  ctvBarrieMain: snowRaster(
    `${CTV_BARRIE_PREFIX}.JPG`,
    "Commercial snow removal in Barrie and Simcoe County — Ground Level Contracting field operations",
  ),
  /** Official YouTube / CTV segment thumbnail (IvSW_aS1T2E) — clean broadcast still for cinema poster. */
  ctvSegmentPoster: snowRaster(
    "ctv-barrie-poster-yt.jpg",
    "CTV News Barrie interview with Ground Level Contracting on commercial snow removal and ice control",
  ),
  ctvComma: snowRaster(
    "247 snow service Orillia, commercial salting Barrie, commercial snow removal Barrie, emergency snow removal Simcoe., Ground Level Contracting, CTV.JPG",
    "Winter maintenance and commercial salting operations by Ground Level Contracting",
  ),
  /** Leftover industrial stills not yet renamed (2, 3). */
  industrial: (n: number) =>
    snowRaster(
      `${INDUSTRIAL_PREFIX} ${n}.JPG`,
      `Industrial commercial snow removal equipment on site — Ground Level Contracting operations photo ${n}`,
    ),
  industrialG: snowRaster(
    "commercial-snow-hauling-loader-simcoe.jpg",
    "Wheel loader dumping a bucket of snow into a dump truck for off-site hauling",
  ),
  industrialS: snowRaster(
    "emergency-night-snow-clearing-industrial.jpg",
    "Ground Level skid steer pushing through deep snow",
  ),
  plazaParkside: snowRaster(
    "retail-plaza-snow-removal-parkside-loader.png",
    "Wheel loader clearing snow in a retail plaza parking lot while shoppers walk the storefronts",
  ),
  officeCampusBarrie: snowRaster(
    "office-campus-snow-removal-barrie.png",
    "Plow truck and loader clearing the entrance to a multi-building office campus",
  ),
  /** Named hub assets (keyword-first kebab filenames). */
  excavatorPiles: snowRaster(
    "commercial-snow-pile-excavator-barrie.jpg",
    "Excavator breaking up compacted snow piles for removal from a commercial site",
  ),
  apartmentLot: snowRaster(
    "commercial-snow-removal-apartment-lot-barrie.jpg",
    "Ground Level loader and plow truck clearing snow from a multi-unit commercial parking lot",
  ),
  industrialBarrie: snowRaster(
    "industrial-snow-equipment-barrie.jpg",
    "Ground Level plow truck and skid steer with a snow pusher parked on a plowed lot",
  ),
  plazaOrillia: snowRaster(
    "apartment-plaza-snow-removal-orillia.jpg",
    "Ground Level pickup with a red plow blade and salt spreader on a cleared lot lined with evergreens",
  ),
  iceControlInnisfil: snowRaster(
    "commercial-ice-control-salting-innisfil.jpg",
    "Ground Level pickup raised on a hoist in a service garage",
  ),
  haulingWasaga: snowRaster(
    "snow-hauling-commercial-wasaga.jpg",
    "Snow-covered skid steer with a plow blade loaded on a flatbed truck at night",
  ),
  yardMidland: snowRaster(
    "industrial-yard-snow-clearing-midland.jpg",
    "Operator in a Ground Level skid steer working beside a snowbank",
  ),
  skidSteerSimcoe: snowRaster(
    "skid-steer-snow-plow-simcoe.jpg",
    "Ground Level plow truck and skid steer side by side on a cleared lot under blue sky",
  ),
  brandedPlowLot: snowRaster(
    "branded-plow-truck-commercial-lot-barrie.jpg",
    "Ground Level pickup with a front plow pushing snow across a wide commercial lot near office buildings",
  ),
  industrialProof: snowRaster(
    "commercial-snow-clearing-industrial-proof.jpg",
    "Loader filling a Ground Level dump truck with snow on a lit parking lot at night",
  ),
  heavyLoaderDocks: snowRaster(
    "industrial-snow-removal-loader-docks.jpg",
    "Ground Level pickup with a front plow on a cleared lot beside storage buildings",
  ),
} as const;

/** Ordered gallery for deterministic `pick(i)` patterns (SSR-stable). */
export const SNOW_REMOVAL_HUB_GALLERY: readonly SnowHubRaster[] = [
  SNOW_MEDIA.hubDefault,
  SNOW_MEDIA.barrieSnow2,
  SNOW_MEDIA.barrieRemoval2,
  SNOW_MEDIA.brandedPlowLot,
  SNOW_MEDIA.excavatorPiles,
  SNOW_MEDIA.ctvBarrie(5),
  SNOW_MEDIA.ctvBarrie(6),
  SNOW_MEDIA.apartmentLot,
  SNOW_MEDIA.ctvBarrie(8),
  SNOW_MEDIA.ctvBarrie(9),
  SNOW_MEDIA.ctvBarrie(10),
  SNOW_MEDIA.ctvBarrieG,
  SNOW_MEDIA.ctvBarrieMain,
  SNOW_MEDIA.ctvComma,
  SNOW_MEDIA.industrialBarrie,
  SNOW_MEDIA.iceControlInnisfil,
  SNOW_MEDIA.industrial(2),
  SNOW_MEDIA.industrial(3),
  SNOW_MEDIA.haulingWasaga,
  SNOW_MEDIA.yardMidland,
  SNOW_MEDIA.heavyLoaderDocks,
  SNOW_MEDIA.industrialProof,
  SNOW_MEDIA.plazaOrillia,
  SNOW_MEDIA.skidSteerSimcoe,
  SNOW_MEDIA.industrialG,
  SNOW_MEDIA.industrialS,
  SNOW_MEDIA.bedrock2,
  SNOW_MEDIA.bedrock3,
  SNOW_MEDIA.bedrock6,
];

export function snowRemovalPhotoByIndex(i: number): SnowHubRaster {
  return SNOW_REMOVAL_HUB_GALLERY[i % SNOW_REMOVAL_HUB_GALLERY.length]!;
}

/** Section-specific rasters for the commercial snow hub (distinct scenes where possible). */
export const SNOW_HUB_SECTION = {
  hero: SNOW_MEDIA.barrieSnow2,
  valueProp: SNOW_MEDIA.brandedPlowLot,
  equipment: SNOW_MEDIA.industrialG,
  sla: SNOW_MEDIA.industrialS,
  contracts: SNOW_MEDIA.bedrock2,
  coverage: SNOW_MEDIA.barrieRemoval2,
  assuranceNarrative: SNOW_MEDIA.ctvBarrie(10),
} as const;

/** Eight service deep dives — parking through office campus. */
export const SNOW_HUB_DEEP_DIVE_RASTERS: readonly SnowHubRaster[] = [
  SNOW_MEDIA.hubDefault,
  SNOW_MEDIA.industrial(3),
  SNOW_MEDIA.iceControlInnisfil,
  SNOW_MEDIA.industrialProof,
  SNOW_MEDIA.haulingWasaga,
  SNOW_MEDIA.excavatorPiles,
  SNOW_MEDIA.apartmentLot,
  SNOW_MEDIA.bedrock3,
];

/** Property-type tab imagery (order matches COMMERCIAL_SNOW_PROPERTY_TYPES.types). */
export const SNOW_HUB_PROPERTY_TAB_RASTERS: readonly SnowHubRaster[] = [
  SNOW_MEDIA.plazaParkside,
  SNOW_MEDIA.industrialG,
  SNOW_MEDIA.plazaOrillia,
  SNOW_MEDIA.skidSteerSimcoe,
  SNOW_MEDIA.officeCampusBarrie,
];

/** Why-choose accordion imagery (order matches COMMERCIAL_SNOW_WHY_CHOOSE.items). */
export const SNOW_HUB_WHY_CHOOSE_RASTERS: readonly SnowHubRaster[] = [
  SNOW_MEDIA.barrieRemoval2,
  SNOW_MEDIA.industrialProof,
  SNOW_MEDIA.industrial(3),
  SNOW_MEDIA.ctvBarrie(5),
  SNOW_MEDIA.bedrock2,
  SNOW_MEDIA.hubDefault,
  SNOW_MEDIA.haulingWasaga,
  SNOW_MEDIA.industrial(2),
  SNOW_MEDIA.ctvBarrie(6),
  SNOW_MEDIA.industrialBarrie,
];

const posterCtv = SNOW_MEDIA.ctvSegmentPoster.src;

/**
 * Hero background loop — CTV extended coverage (muted, replaces hero still when set).
 */
export const SNOW_HUB_HERO_LOOP_VIDEO: SnowHubVideo | null = snowVideo(
  "247 snow service Orillia, commercial salting Barrie, commercial snow removal Barrie, emergency snow removal Simcoe., Ground Level Contracting CTV 3.MP4",
  "CTV — Extended coverage",
  "Additional context from the Barrie newscast package.",
  posterCtv,
);

/**
 * Live `/services/snow-removal/` page imagery — every visible raster slot uses a **unique** `src`.
 * Do not reuse the same still across hero, service tiles, coverage tiles, FAQ, proof, or quote.
 */
/**
 * Single source of truth for every rendered alt on `/services/snow-removal/`.
 * Alts describe what is literally visible in each photo; city names only where the page
 * copy (not the photo) establishes them. Each slot points at its SNOW_MEDIA entry, so the
 * catalog alt and the rendered alt are always the same string. Components read from here.
 */
export const SNOW_HUB_PAGE_IMAGES = {
  hero: SNOW_MEDIA.hubDefault,
  /** Six service bento cards — order matches `SNOW.services.items` image keys. */
  services: {
    lot: SNOW_MEDIA.plazaParkside,
    salt: SNOW_MEDIA.barrieRemoval2,
    hauling: SNOW_MEDIA.industrialG,
    emergency: SNOW_MEDIA.industrialS,
    heavy: SNOW_MEDIA.heavyLoaderDocks,
    portfolio: SNOW_MEDIA.officeCampusBarrie,
  },
  steps: SNOW_MEDIA.excavatorPiles,
  areasFeature: SNOW_MEDIA.apartmentLot,
  /** City coverage tiles — literal descriptions (photos do not show identifiable locations). */
  areas: {
    lot: SNOW_MEDIA.industrialBarrie,
    plaza: SNOW_MEDIA.plazaOrillia,
    ice: SNOW_MEDIA.iceControlInnisfil,
    hauling: SNOW_MEDIA.haulingWasaga,
    heavy: SNOW_MEDIA.yardMidland,
    campus: SNOW_MEDIA.skidSteerSimcoe,
  },
  /** Desktop FAQ figure; the mobile FAQ background copy of this photo is decorative (alt=""). */
  faq: SNOW_MEDIA.brandedPlowLot,
  proof: SNOW_MEDIA.industrialProof,
  /** CTV segment poster (YouTube thumbnail) for the in-page player and VideoObject thumbnail. */
  ctvPoster: SNOW_MEDIA.ctvSegmentPoster,
  /** Decorative only: SnowQuote renders this behind the form with alt="" inside an aria-hidden layer. */
  quote: {
    src: SNOW_MEDIA.barrieSnow2.src,
    alt: "",
  },
} as const;

/** Poster for lazy YouTube CTV embed (cinema block) — alias kept for other templates. */
export const SNOW_HUB_CTV_POSTER = SNOW_HUB_PAGE_IMAGES.ctvPoster;

/** Assert hub page slots never share a src (fails fast in tests / bad edits). */
export function assertSnowHubPageImagesUnique(): void {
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
  const unique = new Set(srcs);
  if (unique.size !== srcs.length) {
    throw new Error(
      `SNOW_HUB_PAGE_IMAGES has duplicate srcs (${srcs.length} slots, ${unique.size} unique)`,
    );
  }
}

/** Local MP4s for proof / media chapter — controls only, no autoplay. */
export const SNOW_HUB_FIELD_VIDEOS: readonly SnowHubVideo[] = [
  snowVideo(
    "247 snow service Orillia, commercial salting Barrie, commercial snow removal Barrie, emergency snow removal Simcoe., Ground Level Contracting CTV.MP4",
    "CTV — Ground Level Contracting winter operations",
    "Full segment clip — commercial snow and salting across Simcoe County.",
    posterCtv,
  ),
  snowVideo(
    "247 snow service Orillia, commercial salting Barrie, commercial snow removal Barrie, emergency snow removal Simcoe., Ground Level Contracting CTV s.MP4",
    "CTV — Short field cut",
    "B-roll and on-site winter service coverage.",
    posterCtv,
  ),
  snowVideo(
    "Ground Level Contracting - Project Video.MP4",
    "Project video — Ground Level Contracting",
    "Commercial construction and site operations reel.",
    SNOW_MEDIA.bedrock3.src,
  ),
  snowVideo(
    "Ground Level Clip.MP4",
    "Ground Level clip",
    "Quick brand and equipment highlight.",
    SNOW_MEDIA.barrieSnow2.src,
  ),
];

/** Distinct rasters for thin snow city landers (Barrie/Orillia use SnowLocationPage). */
export function getSnowLocationImagery(slug: string): { hero: SnowHubRaster; split: SnowHubRaster } {
  if (slug === "commercial-snow-removal-innisfil-ontario") {
    return {
      hero: {
        src: SNOW_MEDIA.plazaParkside.src,
        alt: "Loader and crew clearing a commercial plaza lot — Innisfil and south Simcoe winter operations",
      },
      split: {
        src: SNOW_MEDIA.barrieRemoval2.src,
        alt: "Salt spreader on a commercial parking lot serving Innisfil Highway 400-south properties",
      },
    };
  }
  if (slug === "commercial-snow-removal-wasaga-beach-ontario") {
    return {
      hero: {
        src: SNOW_MEDIA.barrieSnow2.src,
        alt: "Commercial snow removal truck and loader on a cleared lot for Wasaga Beach businesses",
      },
      split: {
        src: SNOW_MEDIA.heavyLoaderDocks.src,
        alt: "Branded plow truck with salt spreader staged for Wasaga Beach commercial winter routes",
      },
    };
  }
  if (slug === "commercial-snow-removal-midland-ontario") {
    return {
      hero: {
        src: SNOW_MEDIA.industrialG.src,
        alt: "Loader and heavy equipment clearing an industrial yard — Midland commercial snow removal",
      },
      split: {
        src: SNOW_MEDIA.industrial(3).src,
        alt: "Industrial snow clearing for Midland harbour-corridor yards and truck routes",
      },
    };
  }
  if (slug === "commercial-snow-removal-simcoe-county") {
    return {
      hero: {
        src: SNOW_MEDIA.officeCampusBarrie.src,
        alt: "Multi-site commercial snow removal at an office campus — Simcoe County winter contracts",
      },
      split: {
        src: SNOW_MEDIA.hubDefault.src,
        alt: "Plow truck clearing a commercial parking lot on a Simcoe County winter contract",
      },
    };
  }
  return {
    hero: SNOW_MEDIA.hubDefault,
    split: SNOW_MEDIA.barrieSnow2,
  };
}
