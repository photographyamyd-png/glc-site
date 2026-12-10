"use client";

import { useEffect, useRef, useState } from "react";

/** Load at most two live pages at a time, so a phone is never asked to open dozens at once. */
const MAX_LOADING = 2;
let loading = 0;
const waiting: Array<() => void> = [];
function acquire(start: () => void) {
  if (loading < MAX_LOADING) {
    loading++;
    start();
  } else waiting.push(start);
}
function release() {
  loading = Math.max(0, loading - 1);
  const next = waiting.shift();
  if (next) {
    loading++;
    next();
  }
}

/**
 * Shows ONE real section of a live page: loads the page in a same-origin iframe, hides every
 * other part of the page, then sizes the frame to that section. Nothing is copied or rebuilt,
 * so motion, hovers, tabs and sliders are the real ones. Loads only when scrolled near.
 *
 * target: "#id" | "h:Heading text" (first section whose heading starts with it) | "header" | "footer"
 */
export function LiveSectionFrame({
  path,
  target,
  title,
  width,
  maxHeight = 2400,
}: {
  path: string;
  target: string;
  title: string;
  width: 1440 | 390;
  maxHeight?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const [scale, setScale] = useState(0.3);
  const [h, setH] = useState(width === 1440 ? 700 : 900);
  const [state, setState] = useState<"wait" | "ok" | "miss">("wait");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / width)));
    ro.observe(el);
    let asked = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !asked) {
          asked = true;
          acquire(() => setNear(true));
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [width]);

  const released = useRef(false);
  const done = () => {
    if (!released.current) {
      released.current = true;
      release();
    }
  };
  useEffect(() => () => done(), []); // eslint-disable-line react-hooks/exhaustive-deps

  const isolate = () => {
    done();
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    const find = (): HTMLElement | null => {
      if (target === "header") return doc.getElementById("site-header") || doc.querySelector("header");
      if (target === "footer") return doc.querySelector("footer");
      if (target.startsWith("#")) return doc.querySelector(target);
      const text = target.slice(2).toLowerCase();
      const hs = [...doc.querySelectorAll("main h1, main h2")] as HTMLElement[];
      const hit = hs.find((x) => (x.textContent || "").replace(/\s+/g, " ").trim().toLowerCase().startsWith(text));
      return (hit?.closest("section") as HTMLElement) || null;
    };
    const el = find();
    if (!el) {
      setState("miss");
      return;
    }
    // Hide everything that is not the section or one of its ancestors.
    let n: HTMLElement | null = el;
    while (n && n !== doc.body) {
      const p: HTMLElement | null = n.parentElement;
      if (p) for (const sib of [...p.children] as HTMLElement[]) if (sib !== n && sib.tagName !== "SCRIPT" && sib.tagName !== "STYLE") sib.style.setProperty("display", "none", "important");
      n = p;
    }
    const css = doc.createElement("style");
    css.textContent = `html,body{overflow:hidden!important;margin:0!important;padding:0!important}
      main,article,[id$="-lane"]{padding:0!important;margin:0!important}
      nextjs-portal,[data-nextjs-toast]{display:none!important}
      ${target === "header" ? "#site-header,header{position:relative!important;top:0!important}" : "#site-header,.gl-header,body>header,[data-site-header]{display:none!important}"}`;
    doc.head.appendChild(css);
    el.style.setProperty("margin", "0", "important");
    if (target !== "header") el.style.setProperty("padding-top", el.style.paddingTop || "", "");
    const fit = () => setH(Math.min(maxHeight, Math.max(120, Math.ceil(el.getBoundingClientRect().height) + (target === "header" ? 420 : 0))));
    fit();
    doc.defaultView?.scrollTo(0, 0);
    new (doc.defaultView as Window & typeof globalThis).ResizeObserver(fit).observe(el);
    setState("ok");
  };

  return (
    <div ref={box} className="w-full min-w-0">
      <div className="relative overflow-hidden border border-[color:var(--glc-line)] bg-[#f4f3f0]" style={{ height: h * scale }}>
        {near ? (
          <iframe
            ref={frame}
            src={path}
            title={title}
            onLoad={() => setTimeout(isolate, 400)}
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{ width, height: h, transform: `scale(${scale})`, opacity: state === "ok" ? 1 : 0 }}
          />
        ) : null}
        {state !== "ok" ? (
          <p className="absolute inset-0 grid place-items-center text-[13px] text-[color:var(--glc-muted-light)]">
            {state === "miss" ? "Section not found on the page" : "Loading the live section…"}
          </p>
        ) : null}
      </div>
      <p className="mt-1 text-[12px] text-[color:var(--glc-muted-light)]">
        {width === 1440 ? "Desktop" : "Phone"} ·{" "}
        <a href={path} target="_blank" rel="noopener noreferrer" className="glc-link">
          open the page
        </a>
      </p>
    </div>
  );
}
