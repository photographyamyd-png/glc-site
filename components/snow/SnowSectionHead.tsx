
/**
 * The one section header for the snow hub: yellow spine, eyebrow, H2, optional lede.
 * Line 2 carries the page's single heading accent: yellow type on dark bands, a yellow
 * marker underline on light bands (yellow type would fail contrast on canvas).
 */
export function SnowSectionHead({
  id,
  eyebrow,
  line1,
  line2,
  lede,
  tone,
  className = "",
}: {
  id: string;
  eyebrow: string;
  line1: string;
  line2?: string;
  lede?: string;
  tone: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <div className="border-l-4 border-[color:var(--y)] pl-5">
        <p className={`eyebrow ${dark ? "text-white" : "text-ink"}`}>{eyebrow}</p>
        <h2
          id={id}
          className={`mt-3 max-w-[26ch] font-serif text-3xl font-bold uppercase leading-tight tracking-tight [text-wrap:balance] sm:text-4xl ${dark ? "text-white" : "text-ink"}`}
        >
          <span className="block">{line1}</span>
          {line2 ? (
            <>
              {" "}
              <span className="block">
                {dark ? <span className="text-[color:var(--y)]">{line2}</span> : line2}
              </span>
            </>
          ) : null}
        </h2>
      </div>
      {lede ? (
        <p
          className={`mt-6 max-w-[42rem] font-sans text-[15px] leading-[1.72] sm:text-base ${dark ? "text-white/90" : "text-[color:var(--text-600)]"}`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
