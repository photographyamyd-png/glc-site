/**
 * Branded FAQ accordion for the snow hub and snow location pages.
 * Native <details> so every answer stays in the DOM (FAQPage schema parity) and works without JS.
 * Tactile surface: machined white card, yellow toggle block that turns to an "x" when open,
 * ink spine on the open item.
 */
export type SnowFaqItem = { q: string; a: string };

export function SnowFaqAccordion({
  items,
  name,
  firstOpen = true,
}: {
  items: readonly SnowFaqItem[];
  /** Groups the items so only one is open at a time (exclusive accordion where supported). */
  name: string;
  firstOpen?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          name={name}
          open={firstOpen && i === 0}
          className="group relative border border-[color:var(--g200)] border-l-4 border-l-[color:var(--g200)] bg-white shadow-[0_2px_0_rgb(30_28_26/0.06),0_10px_24px_rgb(30_28_26/0.06)] transition-[border-color,box-shadow] duration-200 ease-[var(--ease)] open:border-l-[color:var(--y)] open:shadow-[0_2px_0_rgb(30_28_26/0.08),0_18px_40px_rgb(30_28_26/0.12)] hover:border-l-[color:var(--y)]"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-4 py-4 sm:px-6 marker:content-none [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]">
            <span
              className="hidden shrink-0 font-serif text-sm font-bold tabular-nums text-[color:var(--ink-deep)]/40 sm:block"
              aria-hidden
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 flex-1 font-sans text-base font-semibold leading-snug text-[color:var(--ink-deep)] sm:text-[17px]">
              {item.q}
            </span>
            <span
              className="relative flex size-10 shrink-0 items-center justify-center bg-[color:var(--y)] text-[color:var(--ink-deep)] transition-colors duration-200 group-open:bg-[color:var(--ink-deep)] group-open:text-[color:var(--y)] group-active:scale-95"
              aria-hidden
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" className="transition-transform duration-200 ease-[var(--ease)] group-open:rotate-45 motion-reduce:transition-none">
                <path d="M12 4v16M4 12h16" />
              </svg>
            </span>
          </summary>
          <div className="px-4 pb-5 sm:px-6 sm:pl-[3.75rem]">
            <p className="max-w-[65ch] font-sans text-[15px] leading-[1.7] text-[color:var(--ink-deep)] sm:text-base">
              {item.a}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
