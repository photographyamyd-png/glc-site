import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Barlow, Barlow_Semi_Condensed, Inter, Roboto, Roboto_Condensed } from "next/font/google";
import { FontPairingCard } from "@/components/design-library/FontPairingCard";
import { buildPageMetadata } from "@/lib/site/metadata";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400"], display: "swap" });
const robotoCond = Roboto_Condensed({ subsets: ["latin"], weight: ["600"], display: "swap" });
const barlow = Barlow({ subsets: ["latin"], weight: ["400"], display: "swap" });
const barlowSemi = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["600"], display: "swap" });

export const metadata: Metadata = buildPageMetadata({
  title: "Design library: font pairings | Sandbox",
  description: "Subheading and body font comparison. Not indexed.",
  path: "/sandbox/design-library/fonts/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return process.env.NODE_ENV === "production" && process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" && !isVercelPreview;
}

export default function FontPairingsSandboxPage() {
  if (sandboxHidden()) notFound();
  return (
    <div className="bg-[color:var(--g50,#f7f7f7)] px-4 py-14 sm:px-8">
      <div className="mx-auto max-w-[var(--max)]">
        <h1 className="font-serif text-3xl font-bold uppercase text-ink">Font pairings for subheadings and body text</h1>
        <p className="mt-3 max-w-[70ch] text-[color:var(--text-600)]">
          Big headings stay Oswald in all three. Only the subheadings (card titles) and body text change. Today the site uses
          Source Sans 3 bold for both.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <FontPairingCard
            code="F1"
            name="Oswald + Inter"
            note="Most common on modern sites. Inter semibold subheadings, Inter body."
            subFont={inter.style.fontFamily}
            subWeight={600}
            subSize={19}
            subTracking="-0.01em"
            bodyFont={inter.style.fontFamily}
            bodySize={15}
          />
          <FontPairingCard
            code="F2"
            name="Oswald + Roboto"
            note="Classic contractor pairing. Roboto Condensed semibold caps subheadings, Roboto body."
            subFont={robotoCond.style.fontFamily}
            subWeight={600}
            subSize={19}
            subTracking="0.03em"
            subUpper
            bodyFont={roboto.style.fontFamily}
          />
          <FontPairingCard
            code="F3"
            name="Oswald + Barlow (recommended)"
            note="Matches the Barlow Condensed labels already on the site. Barlow Semi Condensed subheadings, Barlow body."
            subFont={barlowSemi.style.fontFamily}
            subWeight={600}
            subSize={21}
            subTracking="0.01em"
            bodyFont={barlow.style.fontFamily}
          />
        </div>
      </div>
    </div>
  );
}
