import { ClaudeLogicWatermark, type ClaudeWatermarkPlacement } from "@/components/ui/ClaudeLogicWatermark";

/**
 * GLC layered motifs, from the saved snow mockup (docs/design-library/snow-mockup).
 * Geometry comes from the site's own assets: claude-logic-mark.svg, glc-wm-03-horizontal-stack.svg
 * and glc-accent-shards-01.svg. Every layer is decorative: aria-hidden, no pointer events.
 */

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

/** Film grain, screen-blended at 6%. */
export function GlcGrain({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-screen ${className}`}
      style={{ backgroundImage: GRAIN }}
      aria-hidden
    />
  );
}

/** Warm yellow radial glow (top right by default). */
export function GlcGlow({ at = "78% 35%", className = "" }: { at?: string; className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ background: `radial-gradient(ellipse 70% 60% at ${at}, rgb(242 183 5 / 0.16), transparent 60%)` }}
      aria-hidden
    />
  );
}

/** Angled GLC stacked lines (glc-wm-03 geometry): white / yellow / white on dark. */
export function GlcStackLines({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const outer = tone === "dark" ? "#fff" : "#3A3632";
  return (
    <svg
      viewBox="0 0 800 200"
      className={`pointer-events-none absolute h-[150px] w-[560px] max-w-none ${className}`}
      aria-hidden
      focusable="false"
    >
      <line x1="48" y1="72" x2="752" y2="72" stroke={outer} strokeWidth="2" opacity=".22" />
      <line x1="120" y1="100" x2="680" y2="100" stroke="#F2B705" strokeWidth="4" opacity=".3" />
      <line x1="64" y1="128" x2="736" y2="128" stroke={outer} strokeWidth="1" opacity=".15" />
    </svg>
  );
}

/** Large GLC L-mark watermark, on-dark: ~0.22 opacity, screen blend, brightness 1.6. */
export function GlcMark({ placement = "bottom-right", className = "" }: { placement?: ClaudeWatermarkPlacement; className?: string }) {
  return (
    <ClaudeLogicWatermark
      placement={placement}
      mode="on-dark"
      className={`opacity-[0.22]! [filter:brightness(1.6)]! [&_img]:w-[clamp(220px,34vw,460px)]! ${className}`}
    />
  );
}

/** Accent-shard divider (glc-accent-shards-01 geometry). "down" sits under a dark band, "up" over one. */
export function GlcShard({ direction = "down", className = "" }: { direction?: "down" | "up"; className?: string }) {
  return (
    <svg
      viewBox="0 0 800 120"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[clamp(60px,9vw,120px)] w-full ${className}`}
      aria-hidden
      focusable="false"
    >
      {direction === "down" ? (
        <>
          <polygon points="0,120 0,70 300,20 800,40 800,120" fill="#111" />
          <polygon points="200,60 450,10 800,20 800,50 400,80" fill="#444" />
          <polygon points="100,90 350,30 800,45 800,70 300,110" fill="#F2B705" />
          <polygon points="250,85 600,40 800,44 800,52 500,95" fill="#C99804" />
          <polygon points="300,100 700,55 800,57 800,62 400,110" fill="#fff" opacity=".2" />
        </>
      ) : (
        <>
          <polygon points="0,0 800,0 800,50 500,100 0,80" fill="#1b1d21" />
          <polygon points="0,60 350,95 800,40 800,58 380,112 0,78" fill="#F2B705" />
          <polygon points="0,72 420,108 800,62 800,68 420,116 0,80" fill="#fff" opacity=".25" />
        </>
      )}
    </svg>
  );
}
