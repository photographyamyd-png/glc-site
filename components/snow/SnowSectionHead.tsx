import { snowH2Base, snowLede, snowSpace } from "@/components/snow/snow-ui";

/**
 * The one section header for the snow hub.
 *
 * Type layers (top to bottom):
 *   1. Eyebrow: Barlow Condensed 13px caps. Yellow on dark bands; ink with a short yellow rule on
 *      light bands (yellow type fails contrast on canvas).
 *   2. H2: Oswald 700 caps, 32 -> 56px. Line 2 carries the single accent: yellow type on dark,
 *      a yellow marker underline on light.
 *   3. Lede: Source Sans 17px.
 *
 * align="left": yellow spine on the left (default, for split layouts).
 * align="center": centred stack, eyebrow flanked by thin rules (for full-width grids).
 */
export function SnowSectionHead({
  id,
  eyebrow,
  line1,
  line2,
  lede,
  tone,
  align = "left",
  className = "",
}: {
  id: string;
  eyebrow: string;
  line1: string;
  line2?: string;
  lede?: string;
  tone: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "dark";
  const centered = align === "center";
  const ruleColor = dark ? "bg-white/25" : "bg-[color:var(--ink-deep)]/20";

  const eyebrowEl = centered ? (
    <p className="flex items-center justify-center gap-4">
      <span className={`h-px w-10 sm:w-16 ${ruleColor}`} aria-hidden />
      <span className={`eyebrow ${dark ? "text-[color:var(--y)]" : "text-ink"}`}>{eyebrow}</span>
      <span className={`h-px w-10 sm:w-16 ${ruleColor}`} aria-hidden />
    </p>
  ) : (
    <p className="flex items-center gap-3">
      {dark ? null : <span className="h-[3px] w-6 bg-[color:var(--y)]" aria-hidden />}
      <span className={`eyebrow ${dark ? "text-[color:var(--y)]" : "text-ink"}`}>{eyebrow}</span>
    </p>
  );

  const h2 = (
    <h2
      id={id}
      className={`${snowSpace.eyebrowToH2} ${centered ? "mx-auto max-w-[24ch]" : "max-w-[22ch]"} ${snowH2Base} ${dark ? "text-white" : "text-[color:var(--ink-deep)]"}`}
    >
      <span className="block">{line1}</span>
      {line2 ? (
        <>
          {" "}
          <span className="mt-1 block">
            {dark ? (
              <span className="text-[color:var(--y)]">{line2}</span>
            ) : (
              <span className="bg-[linear-gradient(transparent_60%,var(--y)_60%)] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
                {line2}
              </span>
            )}
          </span>
        </>
      ) : null}
    </h2>
  );

  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      {centered ? (
        <>
          {eyebrowEl}
          {h2}
        </>
      ) : (
        <div className="border-l-4 border-[color:var(--y)] pl-5">
          {eyebrowEl}
          {h2}
        </div>
      )}
      {lede ? (
        <p
          className={`${snowSpace.headToLede} ${centered ? "mx-auto" : ""} max-w-[40rem] ${snowLede} ${dark ? "text-white/90" : "text-[color:var(--ink-deep)]"}`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
