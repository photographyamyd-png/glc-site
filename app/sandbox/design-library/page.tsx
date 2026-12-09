import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProcessConnectedBand } from "@/components/design-library/ProcessConnectedBand";
import { WhyChooseGlassBand } from "@/components/design-library/WhyChooseGlassBand";
import { HomeCapabilityBentoSection } from "@/components/ground-level/home-copy-lab/HomeCapabilityBentoSection";
import { MegaLinkList } from "@/components/design-library/MegaLinkList";
import { MegaPanelCard } from "@/components/design-library/MegaPanelCard";
import { MegaPanelShell } from "@/components/design-library/MegaPanelShell";
import { DispatchOwnerPhoneButtons } from "@/components/layout/dispatch-owner-phone-buttons";
import navigation from "@/content/navigation.json";
import type { NavigationConfig } from "@/content/types";
import { buildPageMetadata } from "@/lib/site/metadata";
import { ROUTES } from "@/lib/routes";
import { SNOW_MEDIA } from "@/lib/site/snow-removal-media";

export const metadata: Metadata = buildPageMetadata({
  title: "Design library | Sandbox",
  description: "Saved section designs for later use. Not indexed.",
  path: "/sandbox/design-library/",
  noIndex: true,
});

const nav = navigation as NavigationConfig;

function sandboxHidden() {
  const isVercelPreview = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return process.env.NODE_ENV === "production" && process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" && !isVercelPreview;
}

/**
 * Design library: sections saved from the snow mockup (docs/design-library/snow-mockup).
 * Visible in dev and on Vercel Preview only; Production 404s. Not linked or in the sitemap.
 */
export default function DesignLibrarySandboxPage() {
  if (sandboxHidden()) notFound();

  return (
    <div className="bg-[color:var(--brand-canvas)] pt-[var(--site-header-offset)]">
      <h1 className="sr-only">Design library</h1>
      <div className="mx-auto flex max-w-[var(--max)] flex-wrap items-center gap-4 px-4 pt-10 sm:px-8">
        <p className="eyebrow text-ink">More in the library</p>
        <a href="/sandbox/design-library/hauling/" className="cta-hero-fill inline-flex min-h-11 items-center px-5 text-xs font-semibold uppercase tracking-[0.12em]">
          Hauling page sections (H1 to H11)
        </a>
        <a href="/sandbox/design-library/brand/" className="cta-hero-fill inline-flex min-h-11 items-center px-5 text-xs font-semibold uppercase tracking-[0.12em]">
          Brand guide (single source of truth)
        </a>
        <a href="/sandbox/design-library/fonts/" className="cta-hero-fill inline-flex min-h-11 items-center px-5 text-xs font-semibold uppercase tracking-[0.12em]">
          Font pairings (F1 to F3)
        </a>
      </div>
      <div className="h-24" />
      <WhyChooseGlassBand
        id="lib-why"
        eyebrow="Why property managers switch"
        titleLead="Why choose"
        titleAccent="Ground Level"
        sub="Commercial-only routes, so our trucks are never tied up on driveways when your lot needs clearing."
        photoSrc={SNOW_MEDIA.industrialProof.src}
        cards={[
          { icon: "camera", title: "Proof, not promises", text: "GPS arrival and finish times plus camera footage you can send to your insurer." },
          { icon: "clock", title: "Out ahead of the storm", text: "Dispatch at your trigger depth, day or night. No call needed." },
          { icon: "sun", title: "Ice maintenance", text: "Refreeze checks and treatment whenever temperatures drop." },
        ]}
      />
      <div className="h-24" />
      <ProcessConnectedBand
        id="lib-process"
        eyebrow="How it works"
        titleLead="How a commercial snow contract works in"
        titleAccent="Barrie and Orillia"
        steps={[
          { icon: "walk", title: "Free site walk", text: "We mark hazards, pile areas and priority zones." },
          { icon: "doc", title: "Written plan & price", text: "Trigger depth, typically 2.5 to 5 cm. Seasonal, per-event or hybrid." },
          { icon: "truck", title: "We roll at your trigger", text: "24/7, before your opening time." },
          { icon: "camera", title: "You get proof", text: "GPS times and camera footage after each visit." },
        ]}
      />
      <div className="h-24" />
      {/* Homepage #capabilities rows, the live component as-is. */}
      <div className="relative z-30 flex items-center gap-3 border-y-2 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-4 py-3 text-white sm:px-8">
        <span className="bg-[color:var(--y)] px-2 py-0.5 font-label text-sm font-bold text-[color:var(--ink-deep)]">C1</span>
        <span className="font-label text-sm font-semibold uppercase tracking-[0.1em]">Capability rows (homepage)</span>
      </div>
      <HomeCapabilityBentoSection />
      <div className="h-24" />
      {/* Header mega menu pieces, reused as an in-page section. */}
      <MegaPanelShell
        labelledBy="lib-mega"
        kicker={nav.megaMenu.kicker}
        intro="The header's Services dropdown, as a page section: glass intro box plus service cards with the box-to-button rollover."
      >
        {nav.megaMenu.cards.map((c) => (
          <MegaPanelCard key={c.slug} href={ROUTES.service(c.slug)} num={c.num} title={c.title} description={c.description} />
        ))}
      </MegaPanelShell>
      <div className="h-12" />
      <section aria-label="Company menu pieces" className="relative bg-[rgb(10_12_11)] px-4 py-10 sm:px-8">
        <div className="mx-auto grid max-w-[var(--max)] gap-8 md:grid-cols-2">
          {nav.companyMega.columns.map((col) => (
            <MegaLinkList key={col.title} title={col.title} links={col.links} />
          ))}
          <div className="gl-mega-dispatch">
            <div>
              <span className="gl-mega-panel__kicker">{nav.companyMega.dispatchBand.kicker}</span>
              <p className="gl-mega-dispatch__title">{nav.companyMega.dispatchBand.title}</p>
              <p className="gl-mega-dispatch__sub">{nav.companyMega.dispatchBand.sub}</p>
            </div>
            <DispatchOwnerPhoneButtons variant="mega" />
          </div>
        </div>
      </section>
      <div className="h-24" />
    </div>
  );
}
