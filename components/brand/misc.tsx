import { GLC_PHONES, btn, glc, tone, type Tone } from "@/lib/brand/glc-brand";

/** B8: sticky "On this page" nav (sticky on the page; static in the guide). */
export function PageNav({ t, items, sticky = false }: { t: Tone; items: readonly { label: string; href: string }[]; sticky?: boolean }) {
  return (
    <nav aria-label={`On this page (${t} example)`} className={`${sticky ? "lg:sticky lg:top-[var(--header)]" : ""} z-30 border-y ${tone(t, "border-[color:var(--glc-line)] bg-[color:var(--glc-canvas)]/95", "border-white/10 bg-[color:var(--glc-ink)]/95")} backdrop-blur-sm`}>
      <div className="flex items-center gap-2 overflow-x-auto px-4 py-2">
        <ul className="flex min-w-0 flex-1 items-center gap-1">
          {items.map((it, i) => (
            <li key={it.label} className="shrink-0">
              <a
                href={it.href}
                aria-current={i === 0 ? "true" : undefined}
                className={`inline-flex min-h-11 items-center border-b-2 px-3 font-[family-name:var(--glc-font-condensed)] text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors ${i === 0 ? "border-[color:var(--glc-yellow)]" : "border-transparent hover:border-[color:var(--glc-yellow)]"} ${tone(t, "text-[color:var(--glc-ink)]", "text-white")}`}
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#quote" className={`${btn("primary", "md", t)} hidden shrink-0 sm:inline-flex`}>Get a quote</a>
      </div>
    </nav>
  );
}

/** B9: mobile call bar. Phones only on live pages; shown inline here. Yellow quote, charcoal calls. */
export function MobileCallBar({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-3 ${className}`}>
      {GLC_PHONES.map((p, i) => (
        <a key={p.tel} href={`tel:${p.tel}`} className={`${btn("charcoal", "lg")} glc-btn--call px-1! ${i === 0 ? "border-r border-r-white/15" : ""}`}>
          <span className="glc-btn__name">{p.name}</span>
          <span className="glc-btn__num text-[13px]!">{p.display}</span>
        </a>
      ))}
      <a href="#quote" className={`${btn("primary", "lg")} px-1!`}>Get a quote</a>
    </div>
  );
}

/** M1: breadcrumbs. */
export function Breadcrumbs({ t }: { t: Tone }) {
  const c = glc.text[t];
  const crumbs = ["Home", "Services", "Excavation and site preparation"];
  return (
    <nav aria-label={`Breadcrumb (${t} example)`}>
      <ol className={`flex flex-wrap items-center gap-2 ${glc.small} ${c.muted}`}>
        {crumbs.map((cr, i) => (
          <li key={cr} className="flex items-center gap-2">
            {i < crumbs.length - 1 ? (
              <a href="#" className="underline decoration-[color:var(--glc-yellow)] underline-offset-4 hover:text-current">
                {cr}
              </a>
            ) : (
              <span aria-current="page" className={`font-medium ${c.main}`}>{cr}</span>
            )}
            {i < crumbs.length - 1 ? <span aria-hidden>/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** M2: dividers. */
export function Dividers({ t }: { t: Tone }) {
  return (
    <div className="grid gap-6">
      <hr className={`border-0 border-t ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`} />
      <div className="h-1 w-full bg-[color:var(--glc-yellow)]" />
      <div className="h-1 w-24 bg-[color:var(--glc-yellow)]" />
    </div>
  );
}

/** M3: marquee / trust strip. Pauses on reduced motion. */
export function Marquee({ t, items }: { t: Tone; items: readonly string[] }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y py-4 ${tone(t, "border-[color:var(--glc-line)] bg-white", "border-white/10 bg-[color:var(--glc-panel)]")}`}>
      <div className="flex w-max animate-[glc-marquee_30s_linear_infinite] gap-10 motion-reduce:animate-none">
        {row.map((it, i) => (
          <span key={`${it}-${i}`} className={`flex items-center gap-10 ${glc.eyebrow} ${tone(t, "text-[color:var(--glc-ink)]", "text-white")}`} aria-hidden={i >= items.length}>
            {it}
            <span className="size-2 bg-[color:var(--glc-yellow)]" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

/** M4: data table. */
export function DataTable({ t }: { t: Tone }) {
  const c = glc.text[t];
  const rows = [
    ["Fixed price", "One written price for the agreed scope", "Defined site work"],
    ["Unit rate", "Per load, per hour or per cubic metre", "Hauling, variable quantities"],
    ["Seasonal", "Fixed price for the winter", "Snow removal contracts"],
  ];
  return (
    <div className="overflow-x-auto">
      <table className={`w-full min-w-[480px] border-collapse text-left ${glc.small}`}>
        <thead>
          <tr className={`border-b-4 border-[color:var(--glc-yellow)]`}>
            {["Contract", "How it bills", "Best for"].map((h) => (
              <th key={h} scope="col" className={`py-3 pr-4 ${glc.eyebrow} ${c.main}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className={`border-b ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`}>
              {r.map((cell, i) => (
                <td key={cell} className={`py-3 pr-4 ${i === 0 ? `font-medium ${c.main}` : c.muted}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** M5: quote / pull-quote block (editorial, not a testimonial). */
export function PullQuote({ t }: { t: Tone }) {
  const c = glc.text[t];
  return (
    <blockquote className={`${glc.spine}`}>
      <p className={`font-[family-name:var(--glc-font-display)] text-[clamp(1.5rem,2.4vw,2rem)] font-bold uppercase leading-[1.1] ${c.main}`}>Get the ground right first.</p>
      <footer className={`mt-3 ${glc.small} ${c.muted}`}>Editorial pull line, one per page at most</footer>
    </blockquote>
  );
}
