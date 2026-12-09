"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  APPROVED_ON,
  BRAND_CHOICES,
  CHOICES_STORAGE_KEY,
  applySelection,
  clearSelection,
  defaultSelection,
  summarizeSelection,
  type BrandChoice,
  type ChoiceSelection,
} from "@/lib/brand/choices";
import {
  VARIANTS_EVENT,
  acceptAllRecommendations,
  clearReviews,
  loadReviews,
  recommendFor,
  scanVariants,
  setVerdict,
  summarizeReviews,
  type VariantItem,
  type VariantReviews,
} from "@/lib/brand/review";
import {
  CONTENT_RULES,
  CONTENT_STORAGE_KEY,
  loadRuleSelection,
  saveRuleSelection,
  summarizeRules,
  type RuleSelection,
} from "@/lib/brand/content-rules";

type Pickable = {
  code: string;
  title: string;
  conflict: string;
  status: "approved" | "proposed";
  proposed: string;
  options: readonly { id: string; label: string; usedOn?: string }[];
};

/** Rules Amy has explicitly picked (stored), as opposed to still showing the suggestion. */
function pickedRuleCodes(): Set<string> {
  try {
    return new Set(Object.keys(JSON.parse(window.localStorage.getItem(CONTENT_STORAGE_KEY) ?? "{}") as RuleSelection));
  } catch {
    return new Set();
  }
}

function load(): ChoiceSelection {
  try {
    const raw = window.localStorage.getItem(CHOICES_STORAGE_KEY);
    if (raw) return { ...defaultSelection(), ...(JSON.parse(raw) as ChoiceSelection) };
  } catch {
    /* ignore */
  }
  return defaultSelection();
}

const OPEN = BRAND_CHOICES.filter((c) => c.status !== "approved");
const LOCKED = BRAND_CHOICES.filter((c) => c.status === "approved");

const cond = "font-[family-name:var(--glc-font-condensed)]";

/**
 * Floating "Choices" panel on the brand guide.
 * Open choices first ("Needs your pick"), then approved choices collapsed (unlock to change),
 * then every "new variant" item on the page with Approve / Reject.
 */
export function ChoicesPanel() {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<ChoiceSelection>(defaultSelection);
  const [reviews, setReviews] = useState<VariantReviews>({});
  const [variants, setVariants] = useState<VariantItem[]>([]);
  const [unlocked, setUnlocked] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [rules, setRules] = useState<RuleSelection>({});
  const [rulesPicked, setRulesPicked] = useState<Set<string>>(new Set());

  const syncReviews = useCallback(() => setReviews(loadReviews()), []);

  useEffect(() => {
    const s = load();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- saved picks live in localStorage, readable only after mount
    setSel(s);
    setMounted(true);
    applySelection(s);
    syncReviews();
    setRules(loadRuleSelection());
    setRulesPicked(pickedRuleCodes());
    const scan = () => setVariants(scanVariants());
    const t = window.setTimeout(scan, 300);
    const onOpen = () => setOpen(true);
    window.addEventListener("glc-open-choices", onOpen);
    window.addEventListener(VARIANTS_EVENT, syncReviews);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("glc-open-choices", onOpen);
      window.removeEventListener(VARIANTS_EVENT, syncReviews);
      clearSelection();
    };
  }, [syncReviews]);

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

  const pickRule = (code: string, id: string) => {
    const stored = { ...(JSON.parse(window.localStorage.getItem(CONTENT_STORAGE_KEY) ?? "{}") as RuleSelection), [code]: id };
    saveRuleSelection(stored);
    setRules(loadRuleSelection());
    setRulesPicked(new Set(Object.keys(stored)));
  };

  const reset = () => {
    saveRuleSelection(null);
    setRules(loadRuleSelection());
    setRulesPicked(new Set());
    const d = defaultSelection();
    setSel(d);
    applySelection(d);
    setUnlocked({});
    clearReviews();
    try {
      window.localStorage.removeItem(CHOICES_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const copy = async () => {
    try {
      const text = `My brand choices:\n${summarizeSelection(sel)}\n\nMy content rules:\n${summarizeRules(rules)}\n\n${summarizeReviews(variants, reviews)}`;
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* ignore */
    }
  };

  const toReview = variants.filter((v) => !reviews[v.key]).length;
  const openRules = CONTENT_RULES.filter((r) => r.status !== "approved");
  const lockedRules = CONTENT_RULES.filter((r) => r.status === "approved");
  const rulesLeft = openRules.filter((r) => !rulesPicked.has(r.code)).length;

  if (!mounted) return null;

  const fieldset = (c: BrandChoice) => choiceSet(c, sel[c.code], (id) => pick(c.code, id));
  const ruleSet = (r: (typeof CONTENT_RULES)[number]) =>
    choiceSet({ ...r, conflict: r.rule, status: "proposed" }, rules[r.code], (id) => pickRule(r.code, id), rulesPicked.has(r.code) ? "Picked" : "Needs your pick");

  const choiceSet = (c: Pickable, value: string | undefined, onPick: (id: string) => void, flag?: string) => (
    <fieldset key={c.code} className={`py-4 ${c.status === "approved" ? "" : "border-b border-[color:var(--glc-line)] last:border-b-0"}`}>
      <legend className="flex flex-wrap items-center gap-2">
        <span className={`bg-[color:var(--glc-yellow)] px-2 py-0.5 ${cond} text-[13px] font-bold`}>{c.code}</span>
        <span className={`${cond} text-[15px] font-semibold uppercase tracking-[0.04em]`}>{c.title}</span>
        {flag ? (
          <span className={`px-2 py-0.5 text-[12px] font-semibold text-white ${flag === "Picked" ? "bg-[#1f7a3a]" : "bg-[#b3261e]"}`}>{flag}</span>
        ) : c.status === "approved" ? null : (
          <span className="bg-[#b3261e] px-2 py-0.5 text-[12px] font-semibold text-white">Needs your pick</span>
        )}
      </legend>
      <p className="mt-2 text-[13px] leading-snug text-[color:var(--glc-muted-light)]">{c.conflict}</p>
      <div className="mt-3 grid gap-2">
        {c.options.map((o) => {
          const on = value === o.id;
          return (
            <label
              key={o.id}
              className={`flex min-h-11 cursor-pointer items-start gap-3 border px-3 py-2 ${on ? "border-[color:var(--glc-ink)] bg-[color:var(--glc-yellow)]/20" : "border-[color:var(--glc-line)]"}`}
            >
              <input type="radio" name={c.code} value={o.id} checked={on} onChange={() => onPick(o.id)} className="mt-1 h-4 w-4 accent-[color:var(--glc-ink)]" />
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold">
                  {o.label}
                  {o.id === c.proposed ? (
                    <span className="ml-2 text-[12px] font-semibold uppercase text-[color:var(--glc-muted-light)]">{c.status === "approved" ? "approved" : "suggested"}</span>
                  ) : null}
                </span>
                {o.usedOn ? <span className="block text-[12px] leading-snug text-[color:var(--glc-muted-light)]">Used on: {o.usedOn}</span> : null}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );

  const heading = (text: string, sub?: string) => (
    <div className="mt-6 border-b-2 border-[color:var(--glc-ink)] pb-2 first:mt-0">
      <p className={`${cond} text-[15px] font-bold uppercase tracking-[0.06em]`}>{text}</p>
      {sub ? <p className="mt-1 text-[13px] leading-snug text-[color:var(--glc-muted-light)]">{sub}</p> : null}
    </div>
  );

  return createPortal(
    <div className="glc-brand">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="glc-choices-panel"
        className={`fixed bottom-4 right-4 z-[1000] inline-flex min-h-12 max-w-[calc(100vw-2rem)] items-center gap-2 border-2 border-[color:var(--glc-ink)] bg-[color:var(--glc-yellow)] px-4 ${cond} text-[14px] font-semibold uppercase tracking-[0.06em] text-[color:var(--glc-ink)] shadow-[0_10px_30px_rgb(0_0_0/0.35)]`}
      >
        Choices · {OPEN.length + rulesLeft} picks{variants.length ? ` + ${toReview} variants to review` : ""}
      </button>

      {open ? (
        <div className="fixed inset-0 z-[1001] flex items-end justify-end bg-black/40 sm:items-stretch" onClick={() => setOpen(false)}>
          <aside
            id="glc-choices-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Single-source brand choices"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full flex-col bg-white text-[color:var(--glc-ink)] shadow-2xl sm:max-h-none sm:w-[440px]"
          >
            <div className="flex items-start justify-between gap-3 bg-[color:var(--glc-ink)] px-5 py-4 text-white">
              <div>
                <p className={`${cond} text-[13px] font-semibold uppercase tracking-[0.08em] text-[color:var(--glc-yellow)]`}>Single source choices</p>
                <p className="mt-1 text-[14px] leading-snug text-white/85">Your pick restyles this whole guide at once. New variants can be approved or rejected here or on each item.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="min-h-11 min-w-11 border border-white/40 text-[20px] leading-none" aria-label="Close choices">
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {OPEN.length ? (
                <>
                  {heading(`Needs your pick (${OPEN.length})`, "Open contradictions. The suggested option is shown until you choose.")}
                  <div className="bg-[color:var(--glc-yellow)]/10 px-3">{OPEN.map(fieldset)}</div>
                </>
              ) : null}

              {openRules.length ? (
                <>
                  {heading(`Content rules — needs your pick (${rulesLeft} of ${openRules.length} left)`, "Sections per page, items per section and if/then rules for every page on the site. The suggested option is shown until you pick.")}
                  <div className="bg-[color:var(--glc-yellow)]/10 px-3">{openRules.map(ruleSet)}</div>
                </>
              ) : null}

              {heading(`New variants to approve (${toReview} of ${variants.length} left)`, "Tones that don't exist on the live site yet. Tap again to undo.")}
              {toReview ? (
                <button type="button" onClick={() => acceptAllRecommendations(variants)} className="glc-btn glc-btn--md glc-btn--primary mt-3 w-full">
                  Accept all Claude recommendations ({toReview})
                </button>
              ) : null}
              <ul className="grid">
                {variants.map((it) => {
                  const v = reviews[it.key];
                  const code = it.key.split(":")[0].toLowerCase();
                  return (
                    <li key={it.key} className={`flex flex-wrap items-center gap-2 border-b border-[color:var(--glc-line)] py-2 ${v === "rejected" ? "opacity-60" : ""}`}>
                      <a href={`#${code}`} onClick={() => setOpen(false)} className="min-h-11 min-w-0 flex-1 py-2 text-[14px] leading-snug underline decoration-[color:var(--glc-yellow)] decoration-2 underline-offset-4">
                        {it.label}
                        {v ? <span className={`ml-2 text-[12px] font-bold uppercase ${v === "approved" ? "text-[#1f7a3a]" : ""}`}>{v}</span> : null}
                        <span className="block text-[12px] text-[color:var(--glc-muted-light)] no-underline">
                          Claude recommends: {recommendFor(it.key).verdict === "approved" ? "approve" : "reject"}
                        </span>
                      </a>
                      <button
                        type="button"
                        aria-pressed={v === "approved"}
                        aria-label={`Approve ${it.label}`}
                        onClick={() => setVerdict(it.key, "approved")}
                        className={`min-h-11 min-w-11 border-2 text-[16px] font-bold ${v === "approved" ? "border-[#1f7a3a] bg-[#1f7a3a] text-white" : "border-[color:var(--glc-ink)]"}`}
                      >
                        ✓
                      </button>
                      <button
                        type="button"
                        aria-pressed={v === "rejected"}
                        aria-label={`Reject ${it.label}`}
                        onClick={() => setVerdict(it.key, "rejected")}
                        className={`min-h-11 min-w-11 border-2 text-[16px] font-bold ${v === "rejected" ? "border-[color:var(--glc-ink)] bg-[color:var(--glc-ink)] text-white" : "border-[color:var(--glc-ink)]"}`}
                      >
                        ✗
                      </button>
                    </li>
                  );
                })}
              </ul>

              {heading(`Approved (${LOCKED.length})`, `${APPROVED_ON}. These are the permanent defaults.`)}
              <ul className="grid">
                {LOCKED.map((c) => {
                  const o = c.options.find((x) => x.id === sel[c.code]) ?? c.options[0];
                  return (
                    <li key={c.code} className="border-b border-[color:var(--glc-line)] py-2 last:border-b-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`${cond} text-[13px] font-bold`}>{c.code}</span>
                        <span className="min-w-0 flex-1 text-[14px] leading-snug">
                          {c.title}: <strong className="font-semibold">{o.label}</strong>
                          {o.id !== c.proposed ? <span className="ml-1 text-[12px] font-bold uppercase text-[#b3261e]">changed</span> : null}
                        </span>
                        <button
                          type="button"
                          onClick={() => setUnlocked((u) => ({ ...u, [c.code]: !u[c.code] }))}
                          aria-expanded={!!unlocked[c.code]}
                          className="min-h-11 px-2 text-[13px] font-semibold underline underline-offset-4"
                        >
                          {unlocked[c.code] ? "Lock" : "Unlock to change"}
                        </button>
                      </div>
                      {unlocked[c.code] ? fieldset(c) : null}
                    </li>
                  );
                })}
              </ul>

              {lockedRules.length ? heading(`Approved content rules (${lockedRules.length})`, `${APPROVED_ON}. Every page is built and checked against these.`) : null}
              <ul className="grid">
                {lockedRules.map((r) => {
                  const o = r.options.find((x) => x.id === rules[r.code]) ?? r.options[0];
                  return (
                    <li key={r.code} className="border-b border-[color:var(--glc-line)] py-2 last:border-b-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`${cond} text-[13px] font-bold`}>{r.code}</span>
                        <span className="min-w-0 flex-1 text-[14px] leading-snug">
                          {r.title}: <strong className="font-semibold">{o.label}</strong>
                          {o.id !== r.proposed ? <span className="ml-1 text-[12px] font-bold uppercase text-[#b3261e]">changed</span> : null}
                        </span>
                        <button
                          type="button"
                          onClick={() => setUnlocked((u) => ({ ...u, [r.code]: !u[r.code] }))}
                          aria-expanded={!!unlocked[r.code]}
                          className="min-h-11 px-2 text-[13px] font-semibold underline underline-offset-4"
                        >
                          {unlocked[r.code] ? "Lock" : "Unlock to change"}
                        </button>
                      </div>
                      {unlocked[r.code] ? ruleSet(r) : null}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[color:var(--glc-line)] p-4">
              <button type="button" onClick={reset} className="glc-btn glc-btn--md glc-btn--secondary-light">
                Reset all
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
    <button type="button" onClick={() => window.dispatchEvent(new Event("glc-open-choices"))} className="glc-btn glc-btn--md glc-btn--primary">
      Open the choices panel
    </button>
  );
}
