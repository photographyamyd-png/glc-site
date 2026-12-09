import { ClaudeLogicWatermark, type ClaudeWatermarkPlacement } from "@/components/ui/ClaudeLogicWatermark";

/**
 * Background layer stack shared by every snow section, taken from the excavation and homepage
 * sections (excavation-solution, GLServices):
 *   1. sheen: soft top-down light gradient
 *   2. seam: yellow hairline fading in from both edges, marks the section break
 *   3. GLC stacked-line graphic (glc-wm-03), rotated, low opacity
 *   4. GLC mark watermark, bled off one edge
 * All layers are decorative (aria-hidden, pointer-events none) and sit under z-10 content.
 */
export function SnowLayers({
  tone,
  mark = "bottom-right",
  stack,
  seam = true,
}: {
  tone: "dark" | "light";
  mark?: ClaudeWatermarkPlacement | null;
  stack?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  seam?: boolean;
}) {
  const dark = tone === "dark";
  const stackPos = {
    "top-left": "-left-24 -top-6 rotate-[-14deg]",
    "top-right": "-right-24 -top-6 rotate-[14deg]",
    "bottom-left": "-left-24 -bottom-10 rotate-[14deg]",
    "bottom-right": "-right-24 -bottom-10 rotate-[-14deg]",
  } as const;
  return (
    <>
      <div
        className={`pointer-events-none absolute inset-0 z-0 ${
          dark
            ? "bg-[linear-gradient(180deg,rgb(255_255_255/0.04),transparent_42%)]"
            : "bg-[linear-gradient(135deg,rgb(0_0_0/0.025),transparent_50%)]"
        }`}
        aria-hidden
      />
      {seam ? (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-[color:var(--y)]/50 to-transparent"
          aria-hidden
        />
      ) : null}
      {stack ? (
        <div
          className={`pointer-events-none absolute z-0 h-[210px] w-[540px] ${stackPos[stack]} ${dark ? "opacity-25" : "opacity-40"}`}
          style={{
            backgroundImage: "url('/images/Accents-and-Motifs/watermarks/glc-wm-03-horizontal-stack.svg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "100% 100%",
          }}
          data-motif-id="glc-wm-03-horizontal-stack"
          aria-hidden
        />
      ) : null}
      {mark ? (
        <ClaudeLogicWatermark placement={mark} mode={dark ? "on-dark" : "default"} className={dark ? "" : "opacity-[0.08]"} />
      ) : null}
    </>
  );
}
