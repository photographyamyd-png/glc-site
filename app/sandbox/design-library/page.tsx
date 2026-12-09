import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProcessConnectedBand } from "@/components/design-library/ProcessConnectedBand";
import { WhyChooseGlassBand } from "@/components/design-library/WhyChooseGlassBand";
import { buildPageMetadata } from "@/lib/site/metadata";
import { SNOW_MEDIA } from "@/lib/site/snow-removal-media";

export const metadata: Metadata = buildPageMetadata({
  title: "Design library | Sandbox",
  description: "Saved section designs for later use. Not indexed.",
  path: "/sandbox/design-library/",
  noIndex: true,
});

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
    <main className="bg-[color:var(--brand-canvas)] pt-[var(--site-header-offset)]">
      <h1 className="sr-only">Design library</h1>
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
    </main>
  );
}
