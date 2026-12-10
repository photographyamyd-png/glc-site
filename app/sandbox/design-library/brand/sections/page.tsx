import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveSectionFrame } from "@/components/brand/guide/LiveSectionFrame";
import { DROPPED_PATTERNS, SECTION_PATTERNS, type Pick } from "@/lib/brand/section-review";
import { buildPageMetadata } from "@/lib/site/metadata";
import { SectionVariants } from "./variants";

export const metadata: Metadata = buildPageMetadata({
  title: "Section guide | Brand guide | Sandbox",
  description: "Every kept GLC section, shown live from the real pages. Not indexed.",
  path: "/sandbox/design-library/brand/sections/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return process.env.NODE_ENV === "production" && process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" && !isVercelPreview;
}

const PICK: Record<Pick, string> = { keep: "Keep", fix: "Keep but fix", drop: "Drop" };

/**
 * Brand guide, part 2: Amy's kept sections (review 2026-12-09), each shown from its real live
 * page, numbered as in the review sheet. Rules (X/R) live in ../ ; this page is the section kit.
 */
export default function SectionGuidePage() {
  if (sandboxHidden()) notFound();
  const groups = [...new Set(SECTION_PATTERNS.map((p) => p.group))];
  return (
    <div className="bg-[#f4f3f0] pb-24 pt-[var(--site-header-offset,96px)] text-[color:var(--glc-ink)]">
      <header className="bg-[color:var(--glc-ink)] px-4 py-10 text-white sm:px-8">
        <p className="glc-eyebrow text-[color:var(--glc-yellow)]">Brand guide · sections</p>
        <h1 className="glc-h2 mt-2 max-w-[22ch] text-white">
          Your real sections, <span className="text-[color:var(--glc-yellow)]">numbered</span>
        </h1>
        <p className="glc-body mt-4 max-w-[68ch] text-white/80">
          Every section you kept in the review, shown straight from the live page it lives on, so motion, hover, tabs and sliders are the real ones. Codes match the
          review sheet. A yellow tag marks what was changed for you; the rest is noted for each page&apos;s rollout. Rules for type, buttons and spacing are on the{" "}
          <a className="text-[color:var(--glc-yellow)] underline" href="/sandbox/design-library/brand/">
            main guide page
          </a>
          .
        </p>
        <nav className="mt-6 flex flex-wrap gap-2" aria-label="Section groups">
          {groups.map((g) => (
            <a key={g} href={`#${g.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="border border-white/25 px-3 py-2 text-[14px] font-semibold text-white hover:border-[color:var(--glc-yellow)]">
              {g}
            </a>
          ))}
          <a href="#new-variants" className="border border-[color:var(--glc-yellow)] px-3 py-2 text-[14px] font-semibold text-[color:var(--glc-yellow)]">
            New variants
          </a>
        </nav>
      </header>

      {groups.map((g) => (
        <section key={g} id={g.toLowerCase().replace(/[^a-z]+/g, "-")} className="mx-auto max-w-[1400px] px-3 pt-10 sm:px-6">
          <h2 className="border-l-4 border-[color:var(--glc-yellow)] pl-3 font-[family-name:var(--glc-font-condensed)] text-[26px] font-bold uppercase">{g}</h2>
          {SECTION_PATTERNS.filter((p) => p.group === g).map((p) => (
            <article key={p.code} id={p.code.toLowerCase()} className="mt-5 scroll-mt-28 border border-[color:var(--glc-line)] bg-white">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 pt-4">
                <span className="bg-[color:var(--glc-yellow)] px-2 py-0.5 font-[family-name:var(--glc-font-condensed)] text-[15px] font-bold">{p.code}</span>
                <h3 className="font-[family-name:var(--glc-font-condensed)] text-[19px] font-semibold uppercase">{p.name}</h3>
                <span className="text-[13px] text-[color:var(--glc-muted-light)]">Your pick: {PICK[p.pick]}</span>
              </div>
              <div className="grid gap-1 px-4 pb-3 pt-2 text-[14px] leading-snug text-[color:var(--glc-muted-light)]">
                {p.amyNote ? (
                  <p>
                    <strong className="text-[color:var(--glc-ink)]">Your note:</strong> {p.amyNote}
                  </p>
                ) : null}
                {p.fix ? (
                  <p>
                    {p.done ? <span className="mr-2 bg-[color:var(--glc-yellow)] px-1.5 text-[12px] font-bold uppercase text-[color:var(--glc-ink)]">Fixed</span> : null}
                    {p.fix}
                  </p>
                ) : null}
                <p>
                  Used on {p.usedOn} · <code className="text-[12px] [overflow-wrap:anywhere]">{p.file}</code>
                </p>
              </div>
              <div className="grid gap-3 border-t border-[color:var(--glc-line)] bg-[#efede8] p-3 md:grid-cols-[minmax(0,1fr)_200px]">
                <LiveSectionFrame path={p.path} target={p.target} title={`${p.code} ${p.name} desktop`} width={1440} />
                <div className="mx-auto w-full max-w-[200px]">
                  <LiveSectionFrame path={p.path} target={p.target} title={`${p.code} ${p.name} phone`} width={390} maxHeight={3200} />
                </div>
              </div>
            </article>
          ))}
        </section>
      ))}

      <SectionVariants />

      <section className="mx-auto max-w-[1400px] px-3 pt-10 sm:px-6">
        <h2 className="border-l-4 border-[color:var(--glc-line)] pl-3 font-[family-name:var(--glc-font-condensed)] text-[22px] font-bold uppercase">Dropped</h2>
        <ul className="mt-3 grid gap-1 text-[15px]">
          {DROPPED_PATTERNS.map((d) => (
            <li key={d.code}>
              <strong>{d.code}</strong> {d.name}: replaced by {d.replacedBy}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
