"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { MegaMenuCompany } from "@/components/layout/mega-menu-company";
import { MegaMenuServices } from "@/components/layout/mega-menu-services";
import type { CompanyMegaConfig, MobileMegaServiceRow, NavLink, NavigationConfig } from "@/content/types";
import { glc, tone, type Tone } from "@/lib/brand/glc-brand";

/** Remounts its children so CSS entrance animations play again. */
export function Replay({ children, label = "Replay" }: { children: ReactNode; label?: string }) {
  const [n, setN] = useState(0);
  return (
    <div>
      <button type="button" onClick={() => setN((v) => v + 1)} className="glc-btn glc-btn--md glc-btn--secondary-light mb-4 bg-white">
        {label}
      </button>
      <div key={n}>{children}</div>
    </div>
  );
}

/** Intersection reveal demo (live: glc-dna `.reveal` + `.visible`, 0.6s expo, 28px rise, 0.1s steps). */
export function RevealOnView({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`glc-reveal transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${inView ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"}`}
    >
      {children}
    </div>
  );
}

/** Count-up demo (live: StatCellAnimated, 1800ms ease-out, starts when visible). */
export function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) {
        setV(to);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1800);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref} className={className}>
      {v}
      {suffix}
    </span>
  );
}

/** Brand tabs (new shared component; live tab sets differ per page). */
export function BrandTabs({ t, tabs }: { t: Tone; tabs: readonly { label: string; body: string }[] }) {
  const [i, setI] = useState(0);
  const c = glc.text[t];
  return (
    <div>
      <div role="tablist" aria-label={`Tabs example (${t})`} className={`flex flex-wrap gap-1 border-b ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`}>
        {tabs.map((tab, k) => (
          <button
            key={tab.label}
            role="tab"
            type="button"
            aria-selected={i === k}
            onClick={() => setI(k)}
            className={`min-h-11 border-b-4 px-4 font-[family-name:var(--glc-font-condensed)] text-[14px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[color:var(--glc-yellow)] ${
              i === k
                ? `border-[color:var(--glc-yellow)] ${c.main}`
                : `border-transparent ${c.muted} ${tone(t, "hover:bg-[color:var(--glc-line)]", "hover:bg-white/10")}`
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className={`pt-5 glc-body ${c.main}`}>
        {tabs[i].body}
      </div>
    </div>
  );
}

/** Live mega panels, open, in place (the header renders the same components). */
export function StaticMegaServices({ nav }: { nav: NavigationConfig }) {
  const mega = nav.megaMenu;
  return (
    <div className="glc-guide-static">
      <div className="gl-mega-panel is-open" role="region" aria-label="Service lines (example)">
        <MegaMenuServices mega={mega} megaIntro={mega.intro} megaViewHref={mega.viewAllHref} megaViewLabel={mega.viewAllLabel} />
      </div>
    </div>
  );
}

export function StaticMegaCompany({ companyMega }: { companyMega: CompanyMegaConfig }) {
  return (
    <div className="glc-guide-static">
      <div className="gl-mega-panel gl-mega-panel--company is-open" role="region" aria-label="Company (example)">
        <MegaMenuCompany companyMega={companyMega} />
      </div>
    </div>
  );
}

/** Live mobile drawer, open, inside a phone-height frame. */
export function StaticDrawer({ links, rows, logo, dispatch }: { links: NavLink[]; rows: MobileMegaServiceRow[]; logo: string; dispatch: { kicker: string; title: string; sub: string } }) {
  return (
    <div className="glc-guide-static mx-auto max-w-[420px]">
      <MobileDrawer open onClose={() => {}} mobileLinks={links} serviceRows={rows} brandLogoSrc={logo} dispatchBand={dispatch} />
    </div>
  );
}
