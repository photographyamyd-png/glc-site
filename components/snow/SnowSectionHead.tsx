import { snowH2Base, snowLede, snowSpace } from "@/components/snow/snow-ui";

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
          className={`${snowSpace.eyebrowToH2} max-w-[22ch] ${snowH2Base} ${dark ? "text-white" : "text-[color:var(--ink-deep)]"}`}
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
      </div>
      {lede ? (
        <p
          className={`${snowSpace.headToLede} max-w-[40rem] ${snowLede} ${dark ? "text-white/90" : "text-[color:var(--ink-deep)]"}`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
