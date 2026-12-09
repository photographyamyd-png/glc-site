import type { ReactNode } from "react";

/**
 * DESIGN LIBRARY. The header mega panel's look as an in-page section: near-black field with a
 * photo, 3px yellow top border, the same three-layer scrim (faint yellow radial + bottom/top
 * fade + left-to-right darkening), and the glass intro box (.gl-mega-panel__intro) beside a grid.
 * The live header's .gl-mega-panel is not reused because it is hidden until opened and removed
 * below 1024px; the values here are copied from it (app/glc-recovered-mega-extracted.css).
 */
export function MegaPanelShell({
  kicker,
  intro,
  action,
  photoSrc = "/images/services/Excavation/excavation-016.jpg",
  children,
  labelledBy,
}: {
  kicker: string;
  intro: string;
  action?: ReactNode;
  photoSrc?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className="relative isolate overflow-hidden border-b border-white/12 border-t-[3px] border-t-[color:var(--yellow-core)] bg-[rgb(10_12_11)] px-4 py-10 shadow-[0_24px_80px_rgb(0_0_0/0.35)] sm:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${photoSrc})` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(ellipse_82%_66%_at_72%_40%,rgb(242_183_5/0.045)_0%,transparent_56%),linear-gradient(to_top,rgb(10_12_11/0.7),transparent,rgb(10_12_11/0.32)),linear-gradient(to_right,rgb(10_12_11/0.92),rgb(10_12_11/0.78),rgb(10_12_11/0.28))] lg:[background-image:radial-gradient(ellipse_82%_66%_at_72%_40%,rgb(242_183_5/0.045)_0%,transparent_56%),linear-gradient(to_top,rgb(10_12_11/0.7),transparent,rgb(10_12_11/0.32)),linear-gradient(to_right,rgb(10_12_11/0.92),rgb(10_12_11/0.64),transparent)]"
        aria-hidden
      />
      <div className="mx-auto grid max-w-[var(--max)] items-start gap-7 lg:grid-cols-[minmax(200px,240px)_1fr] lg:gap-12">
        <div className="gl-mega-panel__intro">
          <span className="gl-mega-panel__kicker" id={labelledBy}>
            {kicker}
          </span>
          <p>{intro}</p>
          {action}
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
      </div>
    </section>
  );
}
