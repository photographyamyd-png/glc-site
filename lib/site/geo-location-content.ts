import type { GeoLocationKind } from "@/lib/site/geo-locations";

export type GeoLocationExtendedContent = {
  localParagraphs: string[];
  capabilityBullets: string[];
  faq: { q: string; a: string }[];
  seoSections: { title: string; paragraphs: string[] }[];
  resourceLink?: { href: string; label: string };
  siblingLink?: { href: string; label: string };
  /** Extra cross-links (e.g. Barrie + Orillia on thin snow city pages). */
  siblingLinks?: { href: string; label: string }[];
};

const EXCAVATION_BARRIE: GeoLocationExtendedContent = {
  localParagraphs: [
    "Barrie excavation projects span industrial parks south of the 400, institutional campuses, and infill commercial sites where utility congestion and tight staging are normal. We mobilize with locate-confirmed digging, export plans, and survey-tied rough grades so forming and civil trades start on verified control.",
    "Seasonal frost heave, variable glacial till, and municipal ESC requirements shape how we sequence stripping, structural fills, and fine grading on Barrie commercial sites. Our operators know local haul routes, tip approvals, and inspection hold patterns that keep GC schedules intact.",
    "From trenching and footing excavations to multi-acre site clearing and hydrovac support along Hwy 400 corridors, Ground Level Contracting delivers Barrie excavation with disciplined spoils handling and documented turnover for consultants and building officials.",
  ],
  capabilityBullets: [
    "Commercial site clearing and mass excavation",
    "Utility trenching with locate and hydrovac support",
    "Footing and foundation excavations",
    "Structural fill placement and compaction coordination",
    "Survey-tied rough and fine grading",
    "Spoils export and haul logistics",
  ],
  faq: [
    {
      q: "How much does excavation cost in Barrie?",
      a: "Scope drives cost — soil type, access, depth, export volume, and utility density all matter. We provide free on-site estimates with transparent pricing for Barrie commercial and institutional sites.",
    },
    {
      q: "Do you handle excavation permits in Barrie?",
      a: "We coordinate with your consultant team on municipal permits, locates, ESC plans, and haul approvals. Requirements vary by site; we build lead time into the mobilization schedule.",
    },
    {
      q: "What areas of Barrie do you serve?",
      a: "We support industrial, commercial, and institutional projects across Barrie and dispatch regionally across Simcoe County from our Barrie-area base.",
    },
    {
      q: "Can you work on schedule-critical Barrie sites?",
      a: "Yes — we align crew and equipment allocation to your lookahead, with daily communication to supers and project managers on production and holds.",
    },
    {
      q: "Do you also provide excavation in Orillia?",
      a: "Yes — we dispatch the same commercial excavation scope to Orillia from our Barrie-area base. See our Orillia excavation page for lake-country drainage and corridor access context.",
    },
  ],
  seoSections: [
    {
      title: "Why Barrie excavation needs a local partner",
      paragraphs: [
        "Barrie's growth along the 400 corridor and in established industrial zones means excavation crews routinely work around live utilities, tight lot lines, and phased building programs. A contractor who knows Barrie soils, municipal processes, and haul constraints reduces rework and inspection delays.",
        "Ground Level Contracting supports general contractors, developers, and institutional owners who need excavation in Barrie with documented grades, compaction coordination, and clean handoffs to forming and civil trades.",
      ],
    },
    {
      title: "Commercial excavation services in Barrie",
      paragraphs: [
        "Our Barrie excavation scope includes site clearing, mass cut and fill, trenching for site services, footing excavations, pool and deep-feature digs where applicable, and hydrovac support for tight utility clearance.",
        "We integrate with your survey and geotech partners so structural fills, proof rolls, and fine grading meet engineer specifications before slabs, utilities, and paving lock geometry.",
      ],
    },
  ],
  resourceLink: {
    href: "/resources/excavation-barrie-commercial-mobilization/",
    label: "Excavation in Barrie — mobilization guide",
  },
};

const EXCAVATION_ORILLIA: GeoLocationExtendedContent = {
  localParagraphs: [
    "Orillia excavation work often balances lake-adjacent drainage sensitivity, corridor access constraints, and commercial pad programs that must tie cleanly to civil IFC drawings. We plan spoils handling, export routes, and inspection windows before blades move.",
    "Ground Level Contracting supports Orillia commercial and institutional sites with utility-aware digging, trenching for site services, and foundation excavations aligned to engineering schedules.",
    "Whether your project sits near waterfront-influenced soils or inland commercial zones, our Orillia excavation crews deliver survey-tied grades and documented turnover for consultants and building officials.",
    "Barrie-based dispatch keeps mobilization efficient for Orillia GCs — the same excavation discipline we apply on Hwy 400 corridor industrial sites extends to Orillia pad programs and institutional expansions.",
  ],
  capabilityBullets: [
    "Commercial pad and footing excavation",
    "Site service trenching",
    "Mass grading and structural fills",
    "Hydrovac and utility clearance support",
    "Spoils export and haul coordination",
    "Inspection-ready documentation",
  ],
  faq: [
    {
      q: "Do you provide excavation in Orillia?",
      a: "Yes — we serve Orillia commercial, industrial, and institutional sites with full excavation and site preparation scope, including trenching, footing digs, and survey-tied grading.",
    },
    {
      q: "How much does excavation cost in Orillia?",
      a: "Orillia excavation pricing depends on scope, soil conditions, access, export volume, and utility density. We provide free on-site estimates with transparent pricing for commercial and institutional projects.",
    },
    {
      q: "How far in advance should we book Orillia excavation?",
      a: "Contact us as early as your civil drawings and locates allow. Lead time helps secure equipment and align with your forming and utility milestones.",
    },
    {
      q: "Can you coordinate with Orillia municipal requirements?",
      a: "We work with your consultant team on permits, ESC, locates, and haul approvals that apply to your municipality and site conditions.",
    },
    {
      q: "Do you also serve Barrie excavation projects?",
      a: "Yes — we are Barrie-based and dispatch excavation crews across Barrie, Orillia, and Simcoe County. See our Barrie excavation page for industrial corridor and 400-series staging context.",
    },
  ],
  seoSections: [
    {
      title: "Orillia excavation for commercial builds",
      paragraphs: [
        "Orillia developers and GCs need excavation partners who respect schedule holds, utility locates, and geotech specifications on every lift. We sequence earthworks so trades downstream are not waiting on undocumented field changes.",
        "From servicing trenches to multi-lot staging, Ground Level Contracting delivers Orillia excavation with the same discipline we apply across Simcoe County.",
      ],
    },
    {
      title: "Orillia excavation contractor scope",
      paragraphs: [
        "Our Orillia excavation services include commercial pad and footing excavation, site service trenching, mass grading, structural fills, hydrovac support, and spoils export with haul coordination.",
        "We integrate with survey and geotech partners so proof rolls, compaction testing, and fine grading meet engineer specifications before slabs, utilities, and paving lock geometry.",
      ],
    },
  ],
  resourceLink: {
    href: "/resources/excavation-orillia-commercial-site-prep/",
    label: "Excavation in Orillia — site prep guide",
  },
};

const SNOW_INNISFIL: GeoLocationExtendedContent = {
  localParagraphs: [
    "Innisfil commercial lots sit south of Barrie along Highway 400, Innisfil Beach Road and the Alcona retail spine. We clear plazas, warehouses, industrial yards and access lanes on the same commercial-only routes as Barrie — not after a driveway loop through the lakeshore.",
    "Typical Innisfil work is plaza fronts in Alcona, Highway 400-south business parks, and industrial yards off the Yonge Street corridor. Opening-time plans and GPS-logged visit confirmation keep staff lots and customer stalls usable after overnight snow.",
  ],
  capabilityBullets: [
    "Parking lot plowing for Alcona and Innisfil Beach Road plazas",
    "Salting and ice control for freeze-thaw on 400-south lots",
    "Snow hauling when piles take stalls or sightlines",
    "Industrial yards and truck access south of Barrie",
    "Written trigger depth and commercial-only routing",
  ],
  faq: [
    {
      q: "Do you provide commercial snow removal in Innisfil?",
      a: "Yes. We plow, salt and haul snow for Innisfil commercial and industrial properties, including Alcona plazas and Highway 400-south lots. We do not take residential driveways.",
    },
    {
      q: "How does Innisfil dispatch work from Barrie?",
      a: "Barrie is our dispatch base. Innisfil sites on commercial-only routes are sequenced with Highway 400-south lots so your opening time is in the written plan, not leftover after driveway work. Call Terry at (705) 619-4902 to confirm your address.",
    },
    {
      q: "Can Alcona plazas get opening-time clearing?",
      a: "Yes. Alcona and Innisfil Beach Road plazas get parking lot plowing and ice control mapped to your opening window in the written plan. GPS-logged arrival and finish times confirm each visit for tenants and insurers.",
    },
  ],
  seoSections: [
    {
      title: "Commercial snow removal in Innisfil",
      paragraphs: [
        "Innisfil property managers need a winter contractor who treats plazas and yards as commercial work, not a side stop on a residential route. Ground Level Contracting runs commercial-only snow removal for Innisfil lots with written scope, trigger depth and visit confirmation.",
        "We cover parking lot plowing, ice control and snow hauling for businesses along Innisfil Beach Road, Alcona and the Highway 400 corridor south of Barrie.",
      ],
    },
  ],
  resourceLink: {
    href: "/services/snow-removal/",
    label: "Commercial snow removal hub",
  },
  siblingLink: {
    href: "/locations/commercial-snow-removal-barrie-ontario/",
    label: "Commercial snow removal in Barrie",
  },
  siblingLinks: [
    {
      href: "/locations/commercial-snow-removal-barrie-ontario/",
      label: "Commercial snow removal in Barrie",
    },
    {
      href: "/locations/commercial-snow-removal-orillia-ontario/",
      label: "Commercial snow removal in Orillia",
    },
  ],
};

const SNOW_WASAGA: GeoLocationExtendedContent = {
  localParagraphs: [
    "Wasaga Beach commercial properties face lake-effect banding, visitor-season lots and year-round plazas that still have to open on a Monday after a weekend storm. We clear commercial parking lots, lodging lots, office entries and access lanes — not municipal beach or boardwalk work.",
    "Mosley Street and 45th Street retail, motel and plaza lots need opening-time plowing and ice control when Georgian Bay weather stacks overnight. GPS-logged visit confirmation gives property managers a record for tenants and insurers.",
  ],
  capabilityBullets: [
    "Parking lot snow removal for plazas and lodging lots",
    "Ice control on freeze-thaw after lake-effect snow",
    "Access-lane and entry clearing for year-round businesses",
    "Snow hauling when visitor stalls disappear under piles",
    "Commercial-only routes from Barrie dispatch",
  ],
  faq: [
    {
      q: "Do you plow commercial lots in Wasaga Beach year-round?",
      a: "Yes. We provide commercial parking lot snow removal and ice control for year-round Wasaga Beach businesses and lodging lots. Seasonal visitor peaks do not change the written opening-time plan on contracted sites.",
    },
    {
      q: "Do you clear the beach or municipal sidewalks in Wasaga Beach?",
      a: "No. Our Wasaga Beach work is commercial parking lots, access lanes and contracted private property. Municipal beach and sidewalk programs are outside this service.",
    },
    {
      q: "Do you haul snow from Wasaga Beach lodging and plaza lots?",
      a: "Yes. When piles take visitor stalls or block sightlines on Mosley Street and 45th Street commercial lots, we relocate snow off-site so parking and access stay usable through lake-effect events.",
    },
  ],
  seoSections: [
    {
      title: "Parking lot snow removal in Wasaga Beach",
      paragraphs: [
        "Wasaga Beach commercial snow removal is about keeping plaza, lodging and office lots open when lake-effect snow hits Georgian Bay. Ground Level Contracting plows and salts contracted commercial sites with written plans — not driveway routes.",
        "Property managers on Mosley Street and the 45th Street commercial nodes can request a free site walk and a written commercial quote.",
      ],
    },
  ],
  resourceLink: {
    href: "/services/snow-removal/",
    label: "Commercial snow removal hub",
  },
  siblingLink: {
    href: "/locations/commercial-snow-removal-barrie-ontario/",
    label: "Commercial snow removal in Barrie",
  },
  siblingLinks: [
    {
      href: "/locations/commercial-snow-removal-barrie-ontario/",
      label: "Commercial snow removal in Barrie",
    },
    {
      href: "/locations/commercial-snow-removal-orillia-ontario/",
      label: "Commercial snow removal in Orillia",
    },
  ],
};

const SNOW_MIDLAND: GeoLocationExtendedContent = {
  localParagraphs: [
    "Midland commercial lots sit on the harbour corridor, King Street retail, and industrial yards off Penetanguishene Road. Lake-effect and Georgian Bay wind change how snow banks and ice form on those sites compared with inland Barrie parks.",
    "We plow plazas, warehouses, dock yards and truck routes for Midland commercial and industrial properties on commercial-only routes. Opening-time plans and GPS-logged visit confirmation keep harbour-adjacent lots usable after overnight snow.",
  ],
  capabilityBullets: [
    "Plaza and retail parking lot plowing on King Street",
    "Industrial yards, docks and truck routes",
    "Salting and ice control for harbour-corridor freeze-thaw",
    "Snow hauling when piles block stalls or sightlines",
    "Written commercial plans from Barrie dispatch",
  ],
  faq: [
    {
      q: "Do you plow harbour-corridor and industrial lots in Midland?",
      a: "Yes. Commercial snow plowing, salting and ice control cover Midland plazas, industrial yards and harbour-corridor lots. Call Terry at (705) 619-4902 to confirm your site.",
    },
    {
      q: "Is Midland on the same winter program as Barrie?",
      a: "Yes. Midland sites use the same commercial-only routing, written trigger depth and visit confirmation as Barrie and Orillia. Dispatch is from our Barrie-area base.",
    },
    {
      q: "Do dock yards and truck routes get priority in Midland?",
      a: "Yes. Industrial yards, loading docks and truck routes off Penetanguishene Road and the harbour corridor are marked as priority zones in your written plan so deep snow does not shut down shipping or staff access.",
    },
  ],
  seoSections: [
    {
      title: "Commercial snow plowing in Midland",
      paragraphs: [
        "Midland property managers need winter service that treats harbour-adjacent lots, King Street plazas and industrial yards as commercial work. Ground Level Contracting provides parking lot plowing, ice control and snow hauling with written scope.",
        "We do not mix Midland commercial routes with residential driveways, so capacity stays on your lot when Georgian Bay weather hits.",
      ],
    },
  ],
  resourceLink: {
    href: "/services/snow-removal/",
    label: "Commercial snow removal hub",
  },
  siblingLink: {
    href: "/locations/commercial-snow-removal-orillia-ontario/",
    label: "Commercial snow removal in Orillia",
  },
  siblingLinks: [
    {
      href: "/locations/commercial-snow-removal-orillia-ontario/",
      label: "Commercial snow removal in Orillia",
    },
    {
      href: "/locations/commercial-snow-removal-barrie-ontario/",
      label: "Commercial snow removal in Barrie",
    },
  ],
};

const SNOW_SIMCOE: GeoLocationExtendedContent = {
  localParagraphs: [
    "Simcoe County commercial portfolios often span Barrie, Orillia, Innisfil, Midland and Wasaga Beach lots on one invoice. We run one winter standard, one point of contact and commercial-only routes so a storm in the north of the county does not steal trucks from a Barrie plaza.",
    "Regional contracts get a written trigger depth, opening-time plan and GPS-logged visit confirmation for each site. Snow hauling and ice control are scoped per property, then billed in a consolidated commercial invoice.",
  ],
  capabilityBullets: [
    "Multi-site commercial snow removal across Simcoe County",
    "One winter standard and consolidated invoicing",
    "Parking lot plowing, salting and ice control",
    "Snow hauling when piles take parking or docks",
    "24/7 commercial dispatch to the written plan",
  ],
  faq: [
    {
      q: "How does county-wide commercial snow invoicing work across municipalities?",
      a: "Each Barrie, Orillia, Innisfil, Wasaga Beach or Midland site keeps its own opening-time map and trigger depth. You still get one winter standard, one point of contact and a consolidated invoice across the county. Program details live on our commercial snow removal hub.",
    },
    {
      q: "Which Simcoe County municipalities do you serve for commercial snow?",
      a: "We provide commercial snow removal in Barrie and Orillia, plus Innisfil, Wasaga Beach, Midland and other contracted Simcoe County commercial sites in range of our Barrie dispatch. Call Terry at (705) 619-4902 or Ramon at (249) 989-2233 to confirm an address.",
    },
  ],
  seoSections: [
    {
      title: "Regional commercial snow removal in Simcoe County",
      paragraphs: [
        "County-wide commercial snow removal only works if routes are commercial-only and each lot has a written plan. Ground Level Contracting dispatches from Barrie for plazas, warehouses, offices and industrial yards across Simcoe County.",
        "Property managers who hold sites in more than one municipality get one contact, one standard and written visit confirmation after each visit — without driveway routes competing for the same trucks.",
      ],
    },
  ],
  resourceLink: {
    href: "/services/snow-removal/",
    label: "Commercial snow removal hub",
  },
  siblingLink: {
    href: "/locations/commercial-snow-removal-barrie-ontario/",
    label: "Commercial snow removal in Barrie",
  },
  siblingLinks: [
    {
      href: "/locations/commercial-snow-removal-barrie-ontario/",
      label: "Commercial snow removal in Barrie",
    },
    {
      href: "/locations/commercial-snow-removal-orillia-ontario/",
      label: "Commercial snow removal in Orillia",
    },
  ],
};

const BY_SLUG: Record<string, GeoLocationExtendedContent> = {
  "excavation-site-preparation-barrie-ontario": EXCAVATION_BARRIE,
  "excavation-site-preparation-orillia-ontario": EXCAVATION_ORILLIA,
  "commercial-snow-removal-innisfil-ontario": SNOW_INNISFIL,
  "commercial-snow-removal-wasaga-beach-ontario": SNOW_WASAGA,
  "commercial-snow-removal-midland-ontario": SNOW_MIDLAND,
  "commercial-snow-removal-simcoe-county": SNOW_SIMCOE,
};

/** Extended city-specific content when available; otherwise undefined (template-only page). */
export function getGeoLocationExtended(slug: string): GeoLocationExtendedContent | undefined {
  return BY_SLUG[slug];
}

export function getGeoLinkLabel(kind: GeoLocationKind, placeName: string): string {
  if (kind === "excavation") return `Excavation in ${placeName}`;
  if (kind === "grading") return `Grading in ${placeName}`;
  if (kind === "foundations") return `Foundations in ${placeName}`;
  return `Snow removal in ${placeName}`;
}

/** Sibling excavation geo lander for cross-linking Barrie ↔ Orillia. */
export function getExcavationGeoCrossLink(slug: string): { href: string; label: string } | undefined {
  if (slug === "excavation-site-preparation-barrie-ontario") {
    return {
      href: "/locations/excavation-site-preparation-orillia-ontario/",
      label: "Excavation in Orillia",
    };
  }
  if (slug === "excavation-site-preparation-orillia-ontario") {
    return {
      href: "/locations/excavation-site-preparation-barrie-ontario/",
      label: "Excavation in Barrie",
    };
  }
  return undefined;
}
