import type { ReactNode } from "react";
import type { Tone } from "@/lib/brand/glc-brand";
import { VariantReview } from "@/components/brand/guide/VariantReview";

/**
 * Brand guide frame: one numbered item, rendered on a light band AND a dark band.
 * `newTone` marks a tone that does not exist on the live site yet ("new variant — needs approval").
 */
export function Specimen({
  code,
  title,
  token,
  source,
  newTone,
  full = false,
  single,
  note,
  children,
}: {
  code: string;
  title: string;
  token: string;
  source: string;
  newTone?: Tone | "both";
  full?: boolean;
  /** Render one tone only (live components that exist in one tone). */
  single?: Tone;
  note?: string;
  children: (t: Tone) => ReactNode;
}) {
  const isNew = (t: Tone) => newTone === t || newTone === "both";
  const pane = (t: Tone) => (
    <div
      className={`relative min-w-0 ${t === "dark" ? "glc-band-dark glc-on-dark" : "glc-band-light glc-on-light border-t-0"} ${full ? "" : "p-5 sm:p-8"}`}
      data-tone={t}
    >
      <p
        className={`glc-review-row ${full ? "absolute right-3 top-3 z-[60]" : "mb-4"} inline-flex flex-wrap items-center gap-2 font-[family-name:var(--glc-font-condensed)] text-[12px] font-semibold uppercase tracking-[0.08em] ${
          t === "dark" ? "text-white/80" : "text-[color:var(--glc-muted-light)]"
        }`}
      >
        <span className={full ? "bg-black/60 px-2 py-1 text-white" : ""}>{t === "dark" ? "Dark band" : "Light band"}</span>
        {isNew(t) ? <VariantReview code={code} title={title} tone={t} /> : null}
      </p>
      {children(t)}
    </div>
  );
  return (
    <article id={code.toLowerCase()} className="scroll-mt-[calc(var(--header)+72px)] border-t border-[color:var(--glc-line)] bg-white">
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-4 sm:px-8">
        <span className="bg-[color:var(--glc-yellow)] px-2 py-0.5 font-[family-name:var(--glc-font-condensed)] text-[15px] font-bold text-[color:var(--glc-ink)]">{code}</span>
        <h3 className="font-[family-name:var(--glc-font-condensed)] text-[18px] font-semibold uppercase tracking-[0.04em] text-[color:var(--glc-ink)]">{title}</h3>
        <p className="w-full font-mono text-[12px] leading-relaxed text-[color:var(--glc-muted-light)] sm:w-auto">{token}</p>
        <p className="w-full text-[13px] leading-snug text-[color:var(--glc-muted-light)]">
          <strong className="font-semibold text-[color:var(--glc-ink)]">Source:</strong> {source}
          {note ? <> · {note}</> : null}
        </p>
      </header>
      {single ? (
        pane(single)
      ) : (
        <div className={full ? "grid" : "grid md:grid-cols-2"}>
          {pane("light")}
          {pane("dark")}
        </div>
      )}
    </article>
  );
}

/** Group heading (A, T, B, …) inside the guide. */
export function GuideGroup({ id, letter, title, intro, children }: { id: string; letter: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-[calc(var(--header)+64px)]">
      <div className="bg-[color:var(--glc-ink)] px-4 py-8 text-white sm:px-8">
        <p className="glc-eyebrow text-[color:var(--glc-yellow)]">Group {letter}</p>
        <h2 id={`${id}-h`} className="glc-h2 mt-1 text-white">
          <span>{title}</span>
        </h2>
        {intro ? <p className="glc-body mt-3 max-w-[70ch] text-white/80">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Sticky table of contents. */
export function GuideToc({ groups }: { groups: readonly { id: string; label: string }[] }) {
  return (
    <nav aria-label="Brand guide contents" className="sticky top-[var(--header)] z-40 border-b border-[color:var(--glc-line)] bg-white/95 backdrop-blur-sm">
      <ul className="flex gap-1 overflow-x-auto px-3 py-2 sm:px-6">
        {groups.map((g) => (
          <li key={g.id} className="shrink-0">
            <a href={`#${g.id}`} className="inline-flex min-h-11 items-center px-3 font-[family-name:var(--glc-font-condensed)] text-[13px] font-semibold uppercase tracking-[0.08em] text-[color:var(--glc-ink)] hover:bg-[color:var(--glc-yellow)]">
              {g.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
