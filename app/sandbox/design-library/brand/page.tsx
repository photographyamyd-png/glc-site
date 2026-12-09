import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CapabilityRow,
  ContentCard,
  CtaCard,
  FaqCard,
  FieldCard,
  FrostCard,
  PhotoServiceCard,
  PhotoTile,
  ProofCard,
  ServiceIconCard,
  StatCard,
  TestimonialCard,
  WhyRow as WhyRowItem,
  type Img,
} from "@/components/brand/cards";
import { QuoteFormCard, SelectInput, TextArea, TextInput } from "@/components/brand/forms";
import { BrandTabs, StaticDrawer, StaticMegaCompany, StaticMegaServices } from "@/components/brand/guide/client";
import { GuideGroup, GuideToc, Specimen } from "@/components/brand/guide/Specimen";
import { ChoicesPanel, OpenChoicesButton } from "@/components/brand/guide/ChoicesPanel";
import { APPROVED_ON, BRAND_CHOICES } from "@/lib/brand/choices";
import { GridOverlay, SectionRhythm, SpacingScale, WIREFRAMES } from "@/components/brand/guide/Wireframes";
import { FaqAccordion, PlateImage, VideoFrame } from "@/components/brand/interactive";
import { Breadcrumbs, DataTable, Dividers, Marquee, MobileCallBar, PageNav, PullQuote } from "@/components/brand/misc";
import { ArrowLink, CallButtons, Chip, Icon, SectionHeading, TrustRow } from "@/components/brand/primitives";
import {
  CardGridSection,
  CoverageSection,
  CtaBandSection,
  FaqSection,
  HeroSection,
  MediaFeatureSection,
  ProcessSection,
  QuoteSection,
  SAMPLE_FAQ,
  SplitProofSection,
  WhyChooseSection,
} from "@/components/brand/sections";
import { GlcGlow, GlcGrain, GlcShard, GlcStackLines } from "@/components/design-library/GlcLayers";
import type { GlcLineIconName } from "@/components/design-library/GlcLineIcon";
import navigation from "@/content/navigation.json";
import type { NavigationConfig } from "@/content/types";
import { GLC_COLORS, GLC_FONTS, GLC_SPACE, SECTION_KIT, btn, glc, tone, type Tone } from "@/lib/brand/glc-brand";
import { ROUTES } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/site/metadata";
import { dedupeNavLinksPreserveOrder, navHrefKey } from "@/lib/site/nav-dedupe";
import { applySiteContactToNavigation } from "@/lib/site/navigation-contact";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export const metadata: Metadata = buildPageMetadata({
  title: "Brand guide | Sandbox",
  description: "GLC brand system: every token, component and section type. Not indexed.",
  path: "/sandbox/design-library/brand/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return process.env.NODE_ENV === "production" && process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" && !isVercelPreview;
}

const nav = applySiteContactToNavigation(navigation as NavigationConfig);

const EXC = (f: string, alt: string): Img => ({ src: `/images/services/Excavation/${f}`, alt });
const IMG = {
  hero: SNOW_HUB_PAGE_IMAGES.hero,
  proof: SNOW_HUB_PAGE_IMAGES.proof,
  quote: { src: SNOW_HUB_PAGE_IMAGES.quote.src, alt: "Loader clearing snow from loading docks" },
  barrie: SNOW_HUB_PAGE_IMAGES.areas.lot,
  orillia: SNOW_HUB_PAGE_IMAGES.areas.plaza,
  exc1: EXC("excavation-001.jpg", "Excavator digging a commercial site"),
  exc2: EXC("excavation-002.jpg", "Excavation crew preparing a building pad"),
  exc3: EXC("excavation-003.jpg", "Grading equipment on a commercial lot"),
  ctvPoster: SNOW_HUB_PAGE_IMAGES.ctvPoster,
};

const SERVICE_ITEMS = [
  { img: SNOW_HUB_PAGE_IMAGES.services.lot, title: "Your lot, cleared before you open", text: "Parking lots and access lanes planned around your opening time.", short: "Lots and lanes cleared before you open.", badge: "Before your first shift" },
  { img: SNOW_HUB_PAGE_IMAGES.services.salt, title: "Salted, sanded, safe", text: "Pre-storm anti-icing, salting and sanding, plus refreeze checks whenever temperatures drop.", short: "Anti-icing, salting and refreeze checks." },
  { img: SNOW_HUB_PAGE_IMAGES.services.hauling, title: "Piles hauled, not just pushed", text: "Off-site snow hauling when piles block stalls, sightlines, docks or lanes.", short: "Piles hauled off site, stalls back." },
  { img: SNOW_HUB_PAGE_IMAGES.services.emergency, title: "2 a.m. storm? Already moving", text: "24/7 dispatch at your trigger depth. No call required.", short: "24/7 dispatch at your trigger depth." },
  { img: SNOW_HUB_PAGE_IMAGES.services.heavy, title: "Heavy snow. No problem.", text: "Loaders keep docks, yards and truck routes usable in deep snow.", short: "Loaders for docks, yards and deep snow." },
  { img: SNOW_HUB_PAGE_IMAGES.services.portfolio, title: "One contact, every site", text: "One standard and consolidated invoicing for multi-site properties.", short: "One standard and one invoice, every site." },
] as const;

const TOC = [
  { id: "g-x", label: "X Choices" },
  { id: "g-a", label: "A Foundations" },
  { id: "g-t", label: "T Type" },
  { id: "g-b", label: "B Buttons" },
  { id: "g-c", label: "C Cards" },
  { id: "g-n", label: "N Navigation" },
  { id: "g-f", label: "F Forms" },
  { id: "g-i", label: "I Interactive" },
  { id: "g-q", label: "Q FAQ" },
  { id: "g-l", label: "L Layouts" },
  { id: "g-g", label: "G Grid" },
  { id: "g-s", label: "S Sections" },
  { id: "g-m", label: "M More" },
] as const;

function muted(t: Tone) {
  return glc.text[t].muted;
}
function main(t: Tone) {
  return glc.text[t].main;
}

/**
 * THE brand guide: every token, component, layout and section type, numbered, on light and dark.
 * Built only from lib/brand + components/brand, so changing those updates this page and (after
 * rollout) every page. Live-site inventory (real components, every route): ./live/.
 * Dev + Vercel Preview only; Production 404s; noindex; /sandbox/ is robots-disallowed.
 */
export default function BrandGuidePage() {
  if (sandboxHidden()) notFound();

  const mega = nav.megaMenu;
  const companyMega = nav.companyMega;
  const rows = mega.cards.map((c) => ({ href: ROUTES.service(c.slug), slug: c.slug, title: c.title, description: c.description }));
  const merged = dedupeNavLinksPreserveOrder([...nav.mobile.links, ...companyMega.columns.flatMap((c) => c.links)]);
  const drawerLinks = merged.filter((l) => navHrefKey(l.href) !== "/services");

  return (
    <div className="glc-brand bg-[color:var(--glc-canvas)] pt-[var(--site-header-offset)] text-[color:var(--glc-ink)]">
      {/* Roboto + Roboto Condensed for this page only, until the site-wide rollout is approved. */}
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- brand fonts load on the guide only until the site-wide rollout */}
      <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Condensed:wght@600;700&display=swap"
        precedence="default"
      />
      <h1 className="sr-only">GLC brand guide</h1>

      <header className="glc-band-dark glc-on-dark">
        <GlcGrain />
        <GlcGlow />
        <div className="glc-container">
          <div className="glc-spine">
            <p className="glc-eyebrow text-white">Single source of truth · X1–X13 approved Dec 9</p>
            <p className="glc-h1 mt-3 text-white">
              <span>GLC</span> <span>brand</span> <span>guide</span>
            </p>
          </div>
          <p className="glc-lede mt-6 text-white/90">
            Every token, component, layout and section type, numbered so you can say &quot;change C3&quot;. Each item is shown on a light band and a dark band.
            Items marked <span className="glc-chip glc-chip--yellow">New variant — needs approval</span> do not exist on the live site in that tone yet. Approve or reject each one right on the item, or all together in the Choices panel.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/sandbox/design-library/brand/live/" className={btn("primary", "md")}>Live site inventory (real components, every page)</a>
            <a href="/sandbox/design-library/" className={btn("secondary", "md")}>Design library</a>
          </div>
          <p className="glc-small mt-6 text-white/70">Written guide: docs/brand/BRAND-GUIDE.md · Tokens: lib/brand/glc-brand.ts · CSS: app/globals.css (GLC BRAND SYSTEM)</p>
        </div>
      </header>

      <GuideToc groups={TOC} />

      <GuideGroup
        id="g-x"
        letter="X"
        title="Contradictions and choices"
        intro="Every place the live site does the same job two or more ways. Each row is one switch in the Choices panel (yellow button, bottom right). Pick an option and the whole guide, including the live header and footer, restyles at once. Once you approve your picks they become the single source in the code and the written guide, and every page is updated to match."
      >
        <div className="bg-white px-4 py-6 sm:px-8">
          <OpenChoicesButton />
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-[14px] leading-snug">
              <thead>
                <tr className="border-b-2 border-[color:var(--glc-ink)] font-[family-name:var(--glc-font-condensed)] text-[13px] uppercase tracking-[0.06em]">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Choice</th>
                  <th className="py-2 pr-3">The contradiction today</th>
                  <th className="py-2 pr-3">Options (where used)</th>
                  <th className="py-2">Default</th>
                </tr>
              </thead>
              <tbody>
                {BRAND_CHOICES.map((c) => (
                  <tr key={c.code} className="border-b border-[color:var(--glc-line)] align-top">
                    <td className="py-3 pr-3 font-bold">{c.code}</td>
                    <td className="py-3 pr-3 font-semibold">{c.title}</td>
                    <td className="py-3 pr-3">{c.conflict}</td>
                    <td className="py-3 pr-3">
                      <ul className="grid gap-1">
                        {c.options.map((o) => (
                          <li key={o.id}>
                            <strong className="font-semibold">{o.label}</strong>
                            <span className="text-[color:var(--glc-muted-light)]"> · {o.usedOn}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3">
                      {c.options.find((o) => o.id === c.proposed)?.label}
                      <span className="block text-[12px] font-semibold uppercase text-[color:var(--glc-muted-light)]">{c.status === "approved" ? APPROVED_ON : "Needs your pick"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </GuideGroup>

      {/* A FOUNDATIONS ------------------------------------------------------------------------ */}
      <GuideGroup id="g-a" letter="A" title="Foundations" intro="Colour, surfaces, depth and the GLC motifs. Square corners everywhere; round only for process step dots.">
        <Specimen code="A1" title="Colours" token="--glc-yellow · --glc-yellow-hover · --glc-ink · --glc-panel · --glc-canvas · --glc-white · --glc-line · --glc-glass" source="design-system.mdc core tokens, live site CSS">
          {(t) => (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {GLC_COLORS.map((c) => (
                <li key={c.token}>
                  <span className={`block h-16 border ${tone(t, "border-[color:var(--glc-line)]", "border-white/20")}`} style={{ background: `var(${c.token})` }} />
                  <span className={`mt-2 block glc-h3--sm glc-h3 ${main(t)}`}>{c.name}</span>
                  <span className={`block font-mono text-[12px] ${muted(t)}`}>{c.hex}</span>
                  <span className={`mt-1 block text-[13px] leading-snug ${muted(t)}`}>{c.use}</span>
                </li>
              ))}
            </ul>
          )}
        </Specimen>
        <Specimen code="A2" title="Corners, borders and rails" token="radius 0 · 1px --glc-line · 4px yellow rail (glc-rail-top / glc-rail-left / glc-spine) · 2px stat rail" source="design-system.mdc §8 depth and surfaces">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-4">
              <div className={`${tone(t, glc.card, glc.panel)} p-4 text-[13px]`}>Square, 1px</div>
              <div className={`${tone(t, glc.card, glc.panel)} ${glc.railTop} p-4 text-[13px]`}>Top rail 4px</div>
              <div className={`${tone(t, glc.card, glc.panel)} ${glc.railLeft} p-4 text-[13px]`}>Left rail 4px</div>
              <div className="flex items-center gap-2 text-[13px]">
                <span className="size-6 rounded-full bg-[color:var(--glc-yellow)]" /> Round: step dots only
              </div>
            </div>
          )}
        </Specimen>
        <Specimen code="A3" title="Shadows" token="--glc-shadow-card (light cards, FAQ) · --glc-shadow-raised (panels over photos)" source="Snow FAQ cards, hero action panel">
          {(t) => (
            <div className="grid gap-6 sm:grid-cols-3">
              <div className={`${tone(t, glc.card, glc.panel)} p-5 text-[13px]`}>None (default)</div>
              <div className={`${tone(t, glc.card, glc.panel)} p-5 text-[13px] shadow-[var(--glc-shadow-card)]`}>Card</div>
              <div className={`${tone(t, glc.card, glc.panel)} p-5 text-[13px] shadow-[var(--glc-shadow-raised)]`}>Raised</div>
            </div>
          )}
        </Specimen>
        <Specimen code="A4" title="Grain and warm glow" token="GlcGrain (6% screen) · GlcGlow (yellow radial 16%)" source="Snow mockup hero, components/design-library/GlcLayers.tsx" newTone="light" note="Dark bands only on the live site.">
          {(t) => (
            <div className={`relative h-40 overflow-hidden ${tone(t, "bg-[color:var(--glc-canvas)]", "bg-[color:var(--glc-ink)]")}`}>
              <GlcGrain className={t === "light" ? "mix-blend-multiply" : ""} />
              <GlcGlow />
              <span className={`absolute bottom-3 left-3 text-[13px] ${main(t)}`}>Grain + glow</span>
            </div>
          )}
        </Specimen>
        <Specimen code="A5" title="GLC L-mark watermark" token="ClaudeLogicWatermark / GlcMark · on dark 0.22 opacity · on light 0.18" source="Homepage, snow coverage (#11), mockup">
          {(t) => (
            <div className={`relative h-48 overflow-hidden ${tone(t, "bg-[color:var(--glc-canvas)]", "bg-[color:var(--glc-ink)]")}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
              <img src="/images/Logos/claude-logic-mark.svg" alt="" className={`absolute -right-6 top-2 h-48 w-auto ${tone(t, "opacity-[0.18]", "opacity-[0.22] [filter:brightness(1.6)]")}`} />
            </div>
          )}
        </Specimen>
        <Specimen code="A6" title="Stack lines" token="GlcStackLines tone=dark|light · rotate -14deg" source="Snow mockup, coverage #11">
          {(t) => (
            <div className={`relative h-40 overflow-hidden ${tone(t, "bg-[color:var(--glc-canvas)]", "bg-[color:var(--glc-ink)]")}`}>
              <GlcStackLines tone={t} className="left-0 top-4 -rotate-[14deg]" />
            </div>
          )}
        </Specimen>
        <Specimen code="A7" title="Accent shard divider" token="GlcShard direction=down (under a dark band) | up (over one)" source="Snow preview #6 hero edge, mockup process band" newTone="light">
          {(t) => (
            <div className={tone(t, "bg-[color:var(--glc-canvas)]", "bg-[color:var(--glc-ink)]")}>
              <GlcShard direction={t === "dark" ? "down" : "up"} />
            </div>
          )}
        </Specimen>
      </GuideGroup>

      {/* T TYPE ------------------------------------------------------------------------------- */}
      <GuideGroup id="g-t" letter="T" title="Typography" intro={`${GLC_FONTS.display}. ${GLC_FONTS.condensed}. ${GLC_FONTS.body}. Nothing below 12px.`}>
        <Specimen code="T1" title="H1, three lines, last line accent" token="glc-h1 · Oswald 700 caps · clamp(46px, 6.4vw, 92px) · lh 0.92" source="Snow hero (white first line) + homepage three-act" newTone="light" note="Light tone keeps the last line ink (yellow fails contrast).">
          {(t) => (
            <p className={`${glc.h1} ${main(t)}`}>
              <span>Commercial</span> <span>snow removal</span> <span>in Barrie &amp; Orillia</span>
            </p>
          )}
        </Specimen>
        <Specimen code="T2" title="H2 on the yellow spine, with eyebrow" token="glc-spine + glc-eyebrow + glc-h2 · Oswald 700 caps · clamp(32px, 3.4vw, 48px) · lh 1.02 · balance" source="Every section header (SectionHeading)" note="Dark: last line yellow. Light: last line ink; the spine carries the yellow. The yellow highlighter bar is retired.">
          {(t) => <SectionHeading t={t} eyebrow="How it works" lines={["How a commercial snow contract works", "in Barrie and Orillia"]} lede="Lede sits under the heading: Roboto 18px, line height 1.6, max 65 characters." />}
        </Specimen>
        <Specimen code="T3" title="H3 / card and step titles" token="glc-h3 · Roboto Condensed 600 caps · 20 → 24px · glc-h3--sm 18 → 20px" source="Cards, steps, panels">
          {(t) => (
            <div className="grid gap-3">
              <p className={`${glc.h3} ${main(t)}`}>Salted, sanded, safe</p>
              <p className={`${glc.h3Sm} ${main(t)}`}>Small title: book winter coverage</p>
            </div>
          )}
        </Specimen>
        <Specimen code="T4" title="Eyebrow" token="glc-eyebrow (and .eyebrow inside .glc-brand) · Roboto Condensed 600 caps 13px · tracking 0.08em" source="Every section">
          {(t) => <p className={`${glc.eyebrow} ${main(t)}`}>As seen on CTV News Barrie</p>}
        </Specimen>
        <Specimen code="T5" title="Lede" token="glc-lede · Roboto 18px / 1.6 · max 65ch" source="Section intros">
          {(t) => <p className={`${glc.lede} ${main(t)}`}>We plow, salt and haul for utility sites, national-brand locations, plazas and offices in Barrie and Orillia.</p>}
        </Specimen>
        <Specimen code="T6" title="Body and small text" token="glc-body · Roboto 16px / 1.65 · glc-small 14px / 1.5 · floor 12px (chips, captions)" source="Cards, paragraphs, captions">
          {(t) => (
            <div className="grid gap-3">
              <p className={`${glc.body} ${main(t)}`}>Body: every visit is GPS-logged with arrival and finish times, and every piece of equipment carries cameras.</p>
              <p className={`${glc.small} ${muted(t)}`}>Small: free site walk. Written price. No obligation.</p>
              <p className={`text-[12px] ${muted(t)}`}>12px floor: legal lines, chip text. Nothing smaller.</p>
            </div>
          )}
        </Specimen>
        <Specimen code="T7" title="Links" token="glc-link (inline, yellow underline) · glc-arrow-link (Roboto Condensed 14px caps, arrow nudges on hover)" source="Coverage panels, quote cross-links">
          {(t) => (
            <div className="grid gap-3">
              <p className={`${glc.body} ${main(t)}`}>
                See how we work on our <a className={glc.link} href="#">about page</a>.
              </p>
              <ArrowLink t={t} href="#">Commercial snow removal in Barrie</ArrowLink>
            </div>
          )}
        </Specimen>
        <Specimen code="T8" title="Lists" token="glc-list · 10×3px yellow dash bullet" source="New shared list style" newTone="both">
          {(t) => (
            <ul className={`${glc.list} ${glc.body} ${main(t)}`}>
              <li>Pre-storm anti-icing</li>
              <li>Salting and sanding for freeze-thaw</li>
              <li>Refreeze checks between snowfalls</li>
            </ul>
          )}
        </Specimen>
        <Specimen code="T9" title="Stat numerals" token="glc-stat · Oswald 700 · clamp(32px, 3.2vw, 44px)" source="Hero trust row, stat cards, homepage stats" newTone="light">
          {(t) => <TrustRow t={t} />}
        </Specimen>
      </GuideGroup>

      {/* B BUTTONS ---------------------------------------------------------------------------- */}
      <GuideGroup id="g-b" letter="B" title="Buttons and calls" intro="Two styles × two sizes. Primary = yellow fill. Secondary = outline (white on dark, ink on light). Large 56px: hero, form submit, hero calls. Medium 48px: section CTAs and section calls. Roboto Condensed 600 caps 14px.">
        <Specimen code="B1" title="Primary, large (56px)" token="btn('primary','lg') → glc-btn glc-btn--lg glc-btn--primary" source="Snow #3 button system">
          {(t) => <a href="#" className={btn("primary", "lg", t)}>Get a free quote</a>}
        </Specimen>
        <Specimen code="B2" title="Primary, medium (48px)" token="btn('primary','md')" source="Section CTAs">
          {(t) => <a href="#" className={btn("primary", "md", t)}>Book your free site walk</a>}
        </Specimen>
        <Specimen code="B3" title="Secondary outline, large and medium" token="btn('secondary','lg'|'md', tone)" source="Snow #3 outline buttons" newTone="light">
          {(t) => (
            <div className="flex flex-wrap gap-3">
              <a href="#" className={btn("secondary", "lg", t)}>Watch the segment</a>
              <a href="#" className={btn("secondary", "md", t)}>Watch the segment</a>
            </div>
          )}
        </Specimen>
        <Specimen code="B4" title="States: default, hover, focus, disabled" token=".is-hover / .is-focus mirror :hover / :focus-visible · focus = ink ring + 3px yellow outline" source="New shared states">
          {(t) => (
            <div className="flex flex-wrap gap-3">
              <span className={btn("primary", "md", t)}>Default</span>
              <span className={`${btn("primary", "md", t)} is-hover`}>Hover</span>
              <span className={`${btn("primary", "md", t)} is-focus`}>Focus</span>
              <button type="button" disabled className={btn("primary", "md", t)}>Disabled</button>
              <span className={`${btn("secondary", "md", t)} is-hover`}>Outline hover</span>
              <span className={`${btn("secondary", "md", t)} is-focus`}>Outline focus</span>
            </div>
          )}
        </Specimen>
        <Specimen code="B5" title="Call buttons, large (name + number, always)" token="CallButtons size=lg · glc-btn--call" source="Snow hero action panel" newTone="light">
          {(t) => <CallButtons t={t} size="lg" />}
        </Specimen>
        <Specimen code="B6" title="Call buttons, medium" token="CallButtons size=md" source="Snow quote + FAQ side card" newTone="light">
          {(t) => <CallButtons t={t} size="md" />}
        </Specimen>
        <Specimen code="B7" title="Text link with arrow" token="ArrowLink · glc-arrow-link" source="Coverage panels, hauling H4 Learn more">
          {(t) => <ArrowLink t={t} href="#">Learn more</ArrowLink>}
        </Specimen>
        <Specimen code="B8" title="Sticky page nav (On this page)" token="PageNav · 13px condensed links, 2px yellow active underline, md quote button" source="Snow page (SnowPageNav)" newTone="dark">
          {(t) => <PageNav t={t} items={[{ label: "Who we serve", href: "#" }, { label: "How it works", href: "#" }, { label: "Services", href: "#" }, { label: "Service area", href: "#" }, { label: "FAQ", href: "#" }]} />}
        </Specimen>
        <Specimen code="B9" title="Mobile call bar (phones, fixed bottom)" token="MobileCallBar · charcoal calls + yellow quote · 56px" source="Snow page (MobileCallBar)" single="dark">
          {() => <MobileCallBar className="mx-auto max-w-[390px]" />}
        </Specimen>
      </GuideGroup>

      {/* C CARDS ------------------------------------------------------------------------------ */}
      <GuideGroup id="g-c" letter="C" title="Cards and info cards" intro="Light bands: solid white card, 1px line. Dark bands: glass over photos, panel (#2E2B28) on flat ink. Every card type found on the live site, rebuilt from tokens.">
        <Specimen code="C1" title="Content card (white / panel)" token="ContentCard · glc-card | glc-panel" source="Homepage + snow light cards">
          {(t) => <ContentCard t={t} variant="panel" title="Commercial-only routes">Our trucks are never tied up on driveways when your lot needs clearing.</ContentCard>}
        </Specimen>
        <Specimen code="C2" title="Glass panel (square corners)" token="glc-glass · rgb(10 12 11/.45) · blur 12px · 1px white/10" source="Why choose band (mockup), mega menu intro" newTone="light" note="Light tone is a frosted white card.">
          {(t) =>
            t === "dark" ? (
              <div className="relative overflow-hidden p-6">
                <div className="absolute inset-0 bg-[url('/images/services/Excavation/excavation-001.jpg')] bg-cover bg-center" aria-hidden />
                <div className="relative">
                  <ContentCard t="dark" title="Proof, not promises">GPS arrival and finish times plus camera footage.</ContentCard>
                </div>
              </div>
            ) : (
              <FrostCard title="Proof, not promises">GPS arrival and finish times plus camera footage.</FrostCard>
            )
          }
        </Specimen>
        <Specimen code="C3" title="Photo service card" token="PhotoServiceCard · 16:9 photo · 4px yellow top rail · whole card links · no numbers, no plate" source="Snow #3 service cards" newTone="dark">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-2">
              <PhotoServiceCard t={t} {...SERVICE_ITEMS[0]} />
              <PhotoServiceCard t={t} {...SERVICE_ITEMS[1]} />
            </div>
          )}
        </Specimen>
        <Specimen code="C4" title="Proof / icon card" token="ProofCard · 48px icon tile + small title + 14px line" source="Snow mockup 'split' stack" newTone="dark">
          {(t) => (
            <div className="grid gap-3">
              <ProofCard t={t} icon="camera" title="On camera" text="Every machine records every visit" />
              <ProofCard t={t} icon="doc" title="In writing" text="Trigger depth, scope and price" />
            </div>
          )}
        </Specimen>
        <Specimen code="C5" title="Stat card" token="StatCard · top rail · glc-stat" source="Hauling H1 glass stat cards, homepage stats band" newTone="light">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard t={t} value="24/7" label="Dispatch at your trigger depth" icon="clock" />
              <StatCard t={t} value="GPS" label="Logged arrival and finish" icon="gps" />
              <StatCard t={t} value="WSIB" label="Compliant crews" icon="shield" />
            </div>
          )}
        </Specimen>
        <Specimen code="C6" title="Testimonial / quote block" token="TestimonialCard · placeholder until a client approves a quote" source="Homepage GLTestimonials pattern" newTone="dark">
          {(t) => <TestimonialCard t={t} />}
        </Specimen>
        <Specimen code="C7" title="CTA card" token="CtaCard · rail top · primary md" source="Snow hero action panel (compact)" newTone="light">
          {(t) => <CtaCard t={t} />}
        </Specimen>
        <Specimen code="C8" title="Capability row" token="CapabilityRow · thumbnail + title + text · lift + yellow left border + photo zoom on hover" source="Homepage #capabilities (HomeCapabilityBentoSection, library C1)" newTone="dark">
          {(t) => (
            <div className="grid gap-3">
              <CapabilityRow t={t} img={IMG.exc1} title="Excavation and site preparation" text="Commercial pads, trenching and mass excavation." />
              <CapabilityRow t={t} img={IMG.exc2} title="Foundations and civil" text="Footings, utilities and civil infrastructure." />
            </div>
          )}
        </Specimen>
        <Specimen code="C9" title="Field service card" token="FieldCard · icon + title + text + Learn more" source="Hauling H4 (glc-dna services-grid-section)" newTone="light">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldCard t={t} icon="truck" title="Site clearing" text="Debris, soil and snow hauled off site on schedule." />
              <FieldCard t={t} icon="loader" title="Loader support" text="Loaders on call for yards, docks and stockpiles." />
            </div>
          )}
        </Specimen>
        <Specimen code="C10" title="Why-choose row (hover fill)" token="WhyRow · number + title + text · yellow fill sweeps in on hover" source="Hauling H6 (glc-dna why-section)" newTone="light">
          {(t) => (
            <div>
              <WhyRowList t={t} />
            </div>
          )}
        </Specimen>
        <Specimen code="C11" title="FAQ card" token="FaqCard · question as a card linking to its answer" source="Hauling H8 (HaulingFaqServiceGridSection)" newTone="light">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-2">
              <FaqCard t={t} n={1} q="How much does site hauling cost?" />
              <FaqCard t={t} n={2} q="Do you haul snow off site?" />
            </div>
          )}
        </Specimen>
        <Specimen code="C12" title="Photo tile" token="PhotoTile · full photo + scrim + white caption · zoom on hover" source="Snow coverage Barrie panel, services bento">
          {() => (
            <div className="grid gap-4 sm:grid-cols-2">
              <PhotoTile img={IMG.exc3} title="Grading" caption="Lots levelled to drawing" />
              <PhotoTile img={IMG.barrie} title="Barrie" caption="Home routes" />
            </div>
          )}
        </Specimen>
        <Specimen code="C13" title="Service card with icon" token="ServiceIconCard · icon tile + title + text + Learn more · lift + yellow border" source="Homepage services grid (glc-dna services-grid-card)" newTone="light">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-2">
              <ServiceIconCard t={t} icon="loader" title="Excavation" text="Mass excavation, trenching and site prep." />
              <ServiceIconCard t={t} icon="flake" title="Snow removal" text="Commercial plowing, salting and hauling." />
            </div>
          )}
        </Specimen>
      </GuideGroup>

      {/* N NAVIGATION ------------------------------------------------------------------------- */}
      <GuideGroup id="g-n" letter="N" title="Navigation" intro="The real header components. N1 is the live header at the top of this page (hover Services and Company to see the real rollovers and transitions; scroll to see the scrolled state). N5 is the live footer at the bottom.">
        <Specimen code="N1" title="Site header: utility bar + main nav (live, top of this page)" token="components/ui/SiteHeader.tsx → components/layout/glc-recovered-site-header.tsx · live on all pages" source="Live site" single="light" note="Utility bar text is 11px today: below the 12px floor, fix in rollout.">
          {(t) => <p className={`${glc.body} ${main(t)}`}>Scroll to the top of this page and hover Services / Company. Shrink the window below 1024px to see the mobile bar and the ≡ drawer button.</p>}
        </Specimen>
        <Specimen code="N2" title="Services mega menu (open)" token="components/layout/mega-menu-services.tsx · live on all pages" source="Live site header" single="dark" note="Desktop only (hidden below 1024px on the live site).">
          {() => (
            <div className="hidden lg:block">
              <StaticMegaServices nav={nav} />
            </div>
          )}
        </Specimen>
        <Specimen code="N3" title="Company mega menu (open)" token="components/layout/mega-menu-company.tsx · live on all pages" source="Live site header" single="dark" note="Desktop only.">
          {() => (
            <div className="hidden lg:block">
              <StaticMegaCompany companyMega={companyMega} />
            </div>
          )}
        </Specimen>
        <Specimen code="N4" title="Mobile drawer (open)" token="components/layout/mobile-drawer.tsx · live on all pages below 1024px" source="Live site header" single="light">
          {() => <StaticDrawer links={drawerLinks} rows={rows} logo="/images/Logos/ground-level-logo.png" dispatch={companyMega.dispatchBand} />}
        </Specimen>
        <Specimen code="N5" title="Footer (live, bottom of this page)" token="components/layout/site-footer-next-clone.tsx · live on all pages" source="Live site" single="dark">
          {() => <a href="#site-footer-anchor" className={btn("secondary", "md", "dark")}>Jump to the live footer</a>}
        </Specimen>
        <Specimen code="N6" title="Breadcrumbs" token="Breadcrumbs · 14px, yellow underline links" source="Location + resource pages" newTone="dark">
          {(t) => <Breadcrumbs t={t} />}
        </Specimen>
      </GuideGroup>

      {/* F FORMS ------------------------------------------------------------------------------ */}
      <GuideGroup id="g-f" letter="F" title="Forms" intro="Fields always sit on white (form card), so they look the same on light and dark bands. 52px fields, 2px border, 16px text (no zoom on iOS).">
        <Specimen code="F1" title="Text input" token="glc-label + glc-input" source="Snow quote form, contact form">
          {(t) => (
            <div className={`${glc.card} p-5`}>
              <TextInput id={`f1-${t}`} label="Name" />
            </div>
          )}
        </Specimen>
        <Specimen code="F2" title="Select" token="glc-input on <select>" source="Snow quote form (property type)">
          {(t) => (
            <div className={`${glc.card} p-5`}>
              <SelectInput id={`f2-${t}`} label="Property type" options={["Plaza", "Industrial", "Office"]} />
            </div>
          )}
        </Specimen>
        <Specimen code="F3" title="Textarea" token="textarea.glc-input · min 120px" source="Contact form" >
          {(t) => (
            <div className={`${glc.card} p-5`}>
              <TextArea id={`f3-${t}`} label="Anything we should know?" />
            </div>
          )}
        </Specimen>
        <Specimen code="F4" title="Error state" token="aria-invalid + glc-field-error (#B3261E, 14px)" source="New shared state" newTone="both">
          {(t) => (
            <div className={`${glc.card} p-5`}>
              <TextInput id={`f4-${t}`} label="Property address" error="Add the street address so we can book the site walk." />
            </div>
          )}
        </Specimen>
        <Specimen code="F5" title="Submit" token="btn('primary','lg') full width" source="Snow quote form">
          {(t) => <button type="button" className={`${btn("primary", "lg", t)} w-full`}>Request my free quote</button>}
        </Specimen>
        <Specimen code="F6" title="Quote form card" token="QuoteFormCard · white card + yellow top rail" source="Snow preview #3 quote form" note="Demo only: does not submit.">
          {(t) => <QuoteFormCard t={t} idPrefix={`f6-${t}`} />}
        </Specimen>
      </GuideGroup>

      {/* I INTERACTIVE ------------------------------------------------------------------------ */}
      <GuideGroup id="g-i" letter="I" title="Interactive" intro="Native, keyboard-friendly patterns. Motion respects reduced-motion settings. Live scroll and hover demos with replay buttons are on the live inventory page.">
        <Specimen code="I1" title="FAQ accordion (first open, rest closed)" token="FaqAccordion · native <details> · yellow toggle in both states, icon rotates 45°" source="Snow FAQ (SnowFaqAccordion)" newTone="dark">
          {(t) => <FaqAccordion t={t} items={SAMPLE_FAQ} name={`i1-${t}`} />}
        </Specimen>
        <Specimen code="I2" title="Tabs" token="BrandTabs · 4px yellow selected underline · 44px targets" source="Drainage StickyTabBox, homepage capabilities rail, testimonials tabs" newTone="both" note="One shared tab style replaces the per-page tab sets.">
          {(t) => (
            <BrandTabs
              t={t}
              tabs={[
                { label: "Seasonal", body: "Fixed price for the season, every event included." },
                { label: "Per event", body: "Billed each time we roll at your trigger depth." },
                { label: "Hybrid", body: "A base price plus per-event billing over a cap." },
              ]}
            />
          )}
        </Specimen>
        <Specimen code="I3" title="Video frame (CTV style)" token="VideoFrame · one 1px frame · plain title + date · red CTV bar kept" source="Snow CTV (CtvVideo), mockup layout" newTone="light">
          {(t) => <VideoFrame t={t} />}
        </Specimen>
        <Specimen code="I4" title="Image on yellow offset plate" token="glc-plate (max two per page: hero action panel + one featured photo)" source="Snow mockup split photo, hero panel">
          {() => <PlateImage img={IMG.proof} />}
        </Specimen>
        <Specimen code="I5" title="Chips and badges" token="glc-chip --ink | --yellow | --outline · 12px condensed caps" source="Service card badges, CTV 'Media' chip">
          {(t) => (
            <div className="flex flex-wrap gap-2">
              <Chip kind="ink">Before your first shift</Chip>
              <Chip kind="yellow">New</Chip>
              <Chip kind="outline" t={t}>Barrie</Chip>
              <Chip kind="outline" t={t}>Orillia</Chip>
            </div>
          )}
        </Specimen>
      </GuideGroup>

      {/* Q FAQ VARIANTS ----------------------------------------------------------------------- */}
      <GuideGroup id="g-q" letter="Q" title="FAQ and accordion variants">
        <Specimen code="Q1" title="Plain list, all closed" token="FaqAccordion openFirst=false" source="Location pages FAQ" newTone="dark">
          {(t) => <FaqAccordion t={t} items={SAMPLE_FAQ.slice(0, 3)} name={`q1-${t}`} openFirst={false} />}
        </Specimen>
        <Specimen code="Q2" title="Card-grid FAQ" token="FaqCard grid" source="Hauling H8" newTone="light">
          {(t) => (
            <div className="grid gap-4 sm:grid-cols-2">
              {SAMPLE_FAQ.map((f, i) => (
                <FaqCard key={f.q} t={t} n={i + 1} q={f.q} />
              ))}
            </div>
          )}
        </Specimen>
        <Specimen code="Q3" title="FAQ with sticky side panel" token="FaqSection (S7)" source="Snow preview #4 side panel" full newTone="dark">
          {(t) => <FaqSection t={t} />}
        </Specimen>
      </GuideGroup>

      {/* L LAYOUTS ---------------------------------------------------------------------------- */}
      <GuideGroup id="g-l" letter="L" title="Layout structures (wireframes)" intro="Grey-box wireframes of every section layout used on the site. Numbers show the order on a 390px phone.">
        {WIREFRAMES.map((w) => (
          <Specimen key={w.code} code={w.code} title={w.title} token="wireframe" source={w.source}>
            {(t) => w.render(t)}
          </Specimen>
        ))}
      </GuideGroup>

      {/* G GRID ------------------------------------------------------------------------------- */}
      <GuideGroup id="g-g" letter="G" title="Grid and spacing">
        <Specimen code="G1" title="Column grid" token="4 cols phones / 12 cols md+ · container 1320 · bleed 1440" source="design-system.mdc §1">
          {(t) => <GridOverlay t={t} />}
        </Specimen>
        <Specimen code="G2" title="Spacing scale" token="GLC_SPACE 8 … 112 · section padding 56 phones / 80 desktop · head→content 40/48" source="design-system.mdc §5">
          {(t) => <SpacingScale t={t} scale={GLC_SPACE} />}
        </Specimen>
        <Specimen code="G3" title="Section rhythm" token="SECTION_KIT tones + assertAlternatingTones() · 1px seam on light" source="design-system.mdc §2 (no visual flatline)">
          {(t) => <SectionRhythm t={t} />}
        </Specimen>
      </GuideGroup>

      {/* S SECTIONS --------------------------------------------------------------------------- */}
      <GuideGroup id="g-s" letter="S" title="Section types" intro="Each section has a fixed default tone so pages alternate. Both tones shown; the non-default one is a new variant.">
        <Specimen code="S1" title={SECTION_KIT.hero.label} token="HeroSection · default dark · GLC layers + shard + plate" source={SECTION_KIT.hero.source} full newTone="light">
          {(t) => <HeroSection t={t} img={IMG.hero} lines={["Commercial", "snow removal", "in Barrie & Orillia"]} />}
        </Specimen>
        <Specimen code="S2" title={SECTION_KIT.splitProof.label} token="SplitProofSection · default light · text | photo (plate) | proof cards · photo first on phones" source={SECTION_KIT.splitProof.source} full newTone="dark">
          {(t) => <SplitProofSection t={t} img={IMG.proof} />}
        </Specimen>
        <Specimen code="S3" title={SECTION_KIT.cardGrid.label} token="CardGridSection · default light · 3/2/1 cols · short text on phones" source={SECTION_KIT.cardGrid.source} full newTone="dark">
          {(t) => <CardGridSection t={t} items={SERVICE_ITEMS} />}
        </Specimen>
        <Specimen code="S4" title={SECTION_KIT.process.label} token="ProcessSection · default dark · yellow icon circles + dashed rail · numbers allowed" source={SECTION_KIT.process.source} full newTone="light">
          {(t) => <ProcessSection t={t} />}
        </Specimen>
        <Specimen code="S5" title={SECTION_KIT.coverage.label} token="CoverageSection · default light · Barrie photo panel, Orillia card, Simcoe card with top rail" source={SECTION_KIT.coverage.source} full newTone="dark">
          {(t) => <CoverageSection t={t} barrie={IMG.barrie} orillia={IMG.orillia} />}
        </Specimen>
        <Specimen code="S6" title={SECTION_KIT.media.label} token="MediaFeatureSection · default dark · video 7 / glass copy 5" source={SECTION_KIT.media.source} full newTone="light">
          {(t) => <MediaFeatureSection t={t} />}
        </Specimen>
        <Specimen code="S7" title={SECTION_KIT.faq.label} token="FaqSection · default light · sticky side card" source={SECTION_KIT.faq.source} full newTone="dark">
          {(t) => <FaqSection t={t} />}
        </Specimen>
        <Specimen code="S8" title={SECTION_KIT.quote.label} token="QuoteSection · default dark · photo band + white form card" source={SECTION_KIT.quote.source} full newTone="light">
          {(t) => <QuoteSection t={t} img={IMG.quote} />}
        </Specimen>
        <Specimen code="S9" title={SECTION_KIT.whyChoose.label} token="WhyChooseSection · default dark · glass cards, square corners" source={SECTION_KIT.whyChoose.source} full newTone="light">
          {(t) => <WhyChooseSection t={t} img={IMG.exc2} />}
        </Specimen>
        <Specimen code="S10" title={SECTION_KIT.ctaBand.label} token="CtaBandSection · default dark · spine + H2 + buttons" source={SECTION_KIT.ctaBand.source} full newTone="light">
          {(t) => <CtaBandSection t={t} />}
        </Specimen>
      </GuideGroup>

      {/* M MORE ------------------------------------------------------------------------------- */}
      <GuideGroup id="g-m" letter="M" title="More reusable pieces">
        <Specimen code="M1" title="Dividers" token="1px seam · 4px yellow rail (full / 96px)" source="design-system.mdc §2 seams">
          {(t) => <Dividers t={t} />}
        </Specimen>
        <Specimen code="M2" title="Marquee / trust strip" token="Marquee · 30s loop · stops on reduced motion" source="Homepage GLMarqueeBand, SnowTrustStrip" newTone="light">
          {(t) => <Marquee t={t} items={["Barrie", "Orillia", "Simcoe County", "24/7 dispatch", "WSIB compliant"]} />}
        </Specimen>
        <Specimen code="M3" title="Data table" token="DataTable · yellow 4px header rule · scrolls inside its box on phones" source="New shared component" newTone="both">
          {(t) => <DataTable t={t} />}
        </Specimen>
        <Specimen code="M4" title="Pull quote" token="PullQuote · spine + Oswald display line" source="Snow CTV supporting line" newTone="light">
          {(t) => <PullQuote t={t} />}
        </Specimen>
        <Specimen code="M5" title="Icon set" token="GlcLineIcon · 1.8 stroke · currentColor" source="components/design-library/GlcLineIcon.tsx">
          {(t) => (
            <ul className="grid grid-cols-5 gap-4 sm:grid-cols-8">
              {(["camera", "clock", "flake", "doc", "walk", "truck", "loader", "pin", "shield", "phone", "gps", "check", "arrow", "sun"] as GlcLineIconName[]).map((n) => (
                <li key={n} className="grid justify-items-center gap-1">
                  <Icon name={n} className={`size-8 ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`} />
                  <span className={`text-[12px] ${muted(t)}`}>{n}</span>
                </li>
              ))}
            </ul>
          )}
        </Specimen>
        <Specimen code="M6" title="Image treatments" token="scrim to-top 92% · left-weighted hero scrim · hover zoom 1.04–1.06 · square crop" source="Hero, coverage, cards">
          {() => (
            <div className="grid gap-4 sm:grid-cols-3">
              <PhotoTile img={IMG.exc1} title="Bottom scrim" caption="Captions on photos" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/services/Excavation/excavation-002.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_12_11/0.9),rgb(10_12_11/0.1))]" />
                <span className="absolute bottom-3 left-3 text-[13px] text-white">Hero scrim (left)</span>
              </div>
              <PlateImage img={IMG.exc3} />
            </div>
          )}
        </Specimen>
      </GuideGroup>

      <div id="site-footer-anchor" />
      <ChoicesPanel />
    </div>
  );
}

function WhyRowList({ t }: { t: Tone }) {
  const rows = [
    { title: "Owners on the phone", text: "Terry and Ramon answer their own phones." },
    { title: "Proof on every visit", text: "GPS times and camera footage." },
    { title: "Commercial only", text: "Never tied up on driveways." },
  ];
  return (
    <div>
      {rows.map((r, i) => (
        <WhyRowItem key={r.title} t={t} n={i + 1} {...r} />
      ))}
    </div>
  );
}

