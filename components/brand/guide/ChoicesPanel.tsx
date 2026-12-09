"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  BRAND_CHOICES,
  CHOICES_STORAGE_KEY,
  applySelection,
  clearSelection,
  defaultSelection,
  summarizeSelection,
  type ChoiceSelection,
} from "@/lib/brand/choices";

function load(): ChoiceSelection {
  try {
    const raw = window.localStorage.getItem(CHOICES_STORAGE_KEY);
    if (raw) return { ...defaultSelection(), ...(JSON.parse(raw) as ChoiceSelection) };
  } catch {
    /* ignore */
  }
  return defaultSelection();
}

/**
 * Floating "Choices" panel on the brand guide. Each switch is one contradiction from the live site;
 * picking an option restyles the whole guide at once (fonts, sizes, buttons, cards…).
 */
export function ChoicesPanel() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<ChoiceSelection>(defaultSelection);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const s = load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- saved picks live in localStorage, readable only after mount
    setSel(s);
    setMounted(true);
    applySelection(s);
    const onOpen = () => setOpen(true);
    window.addEventListener("glc-open-choices", onOpen);
    return () => {
      window.removeEventListener("glc-open-choices", onOpen);
      clearSelection();
    };
  }, []);

  const pick = (code: string, id: string) => {
    const next = { ...sel, [code]: id };
    setSel(next);
    applySelection(next);
    try {
      window.localStorage.setItem(CHOICES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const reset = () => {
    const d = defaultSelection();
    setSel(d);
    applySelection(d);
    try {
      window.localStorage.removeItem(CHOICES_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`My brand choices:\n${summarizeSelection(sel)}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* ignore */
    }
  };

  const changed = BRAND_CHOICES.filter((c) => sel[c.code] !== c.proposed).length;

  if (!mounted) return null;

  return createPortal(
    <div className="glc-brand">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="glc-choices-panel"
        className="fixed bottom-4 right-4 z-[1000] inline-flex min-h-12 items-center gap-2 border-2 border-[color:var(--glc-ink)] bg-[color:var(--glc-yellow)] px-5 font-[family-name:var(--glc-font-condensed)] text-[14px] font-semibold uppercase tracking-[0.08em] text-[color:var(--glc-ink)] shadow-[0_10px_30px_rgb(0_0_0/0.35)]"
      >
        Choices ({BRAND_CHOICES.length}){changed ? ` · ${changed} changed` : ""}
      </button>

      {open ? (
        <div className="fixed inset-0 z-[1001] flex items-end justify-end bg-black/40 sm:items-stretch" onClick={() => setOpen(false)}>
          <aside
            id="glc-choices-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Single-source brand choices"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full flex-col bg-white text-[color:var(--glc-ink)] shadow-2xl sm:max-h-none sm:w-[420px]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[color:var(--glc-line)] bg-[color:var(--glc-ink)] px-5 py-4 text-white">
              <div>
                <p className="font-[family-name:var(--glc-font-condensed)] text-[13px] font-semibold uppercase tracking-[0.08em] text-[color:var(--glc-yellow)]">
                  Single source choices
                </p>
                <p className="mt-1 text-[14px] leading-snug text-white/85">
                  Each switch settles one contradiction on the live site. Your pick restyles this whole guide at once.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="min-h-11 min-w-11 border border-white/40 text-[20px] leading-none"
                aria-label="Close choices"
              >
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {BRAND_CHOICES.map((c) => (
                <fieldset key={c.code} className="border-b border-[color:var(--glc-line)] py-4 last:border-b-0">
                  <legend className="flex flex-wrap items-center gap-2">
                    <span className="bg-[color:var(--glc-yellow)] px-2 py-0.5 font-[family-name:var(--glc-font-condensed)] text-[13px] font-bold">{c.code}</span>
                    <span className="font-[family-name:var(--glc-font-condensed)] text-[15px] font-semibold uppercase tracking-[0.04em]">{c.title}</span>
                    {c.status === "amy" ? (
                      <span className="bg-[color:var(--glc-ink)] px-2 py-0.5 text-[12px] font-semibold text-white">Amy decided</span>
                    ) : null}
                  </legend>
                  <p className="mt-2 text-[13px] leading-snug text-[color:var(--glc-muted-light)]">{c.conflict}</p>
                  <div className="mt-3 grid gap-2">
                    {c.options.map((o) => {
                      const on = sel[c.code] === o.id;
                      return (
                        <label
                          key={o.id}
                          className={`flex min-h-11 cursor-pointer items-start gap-3 border px-3 py-2 ${on ? "border-[color:var(--glc-ink)] bg-[color:var(--glc-yellow)]/20" : "border-[color:var(--glc-line)]"}`}
                        >
                          <input
                            type="radio"
                            name={c.code}
                            value={o.id}
                            checked={on}
                            onChange={() => pick(c.code, o.id)}
                            className="mt-1 h-4 w-4 accent-[color:var(--glc-ink)]"
                          />
                          <span className="min-w-0">
                            <span className="block text-[15px] font-semibold">
                              {o.label}
                              {o.id === c.proposed ? <span className="ml-2 text-[12px] font-semibold uppercase text-[color:var(--glc-muted-light)]">{c.status === "amy" ? "chosen" : "proposed"}</span> : null}
                            </span>
                            <span className="block text-[12px] leading-snug text-[color:var(--glc-muted-light)]">Used on: {o.usedOn}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[color:var(--glc-line)] p-4">
              <button type="button" onClick={reset} className="glc-btn glc-btn--md glc-btn--secondary-light">
                Reset
              </button>
              <button type="button" onClick={copy} className="glc-btn glc-btn--md glc-btn--primary">
                {copied ? "Copied" : "Copy my picks"}
              </button>
            </div>
          </aside>
        </div>
      ) : null}
    </div>,
    document.body,
  );
}

/** Opens the panel from anywhere on the page (e.g. the X group intro). */
export function OpenChoicesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("glc-open-choices"))}
      className="glc-btn glc-btn--md glc-btn--primary"
    >
      Open the choices panel
    </button>
  );
}
