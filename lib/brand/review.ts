/**
 * Approve / reject state for "New variant — needs approval" items on the brand guide.
 * Kept in localStorage next to the X choices and shared between the item badges and the Choices panel.
 */

export type VariantVerdict = "approved" | "rejected";
export type VariantReviews = Record<string, VariantVerdict>;

export const VARIANTS_STORAGE_KEY = "glc-brand-variants-v1";
export const VARIANTS_EVENT = "glc-variants-change";

export function variantKey(code: string, tone: string): string {
  return `${code}:${tone}`;
}

export function loadReviews(): VariantReviews {
  try {
    const raw = window.localStorage.getItem(VARIANTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as VariantReviews) : {};
  } catch {
    return {};
  }
}

function save(r: VariantReviews) {
  try {
    window.localStorage.setItem(VARIANTS_STORAGE_KEY, JSON.stringify(r));
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(VARIANTS_EVENT));
}

/** Set a verdict; picking the same verdict again clears it (back to "to review"). */
export function setVerdict(key: string, v: VariantVerdict) {
  const r = loadReviews();
  if (r[key] === v) delete r[key];
  else r[key] = v;
  save(r);
}

export function clearReviews() {
  save({});
}

export type VariantItem = { key: string; label: string };

/** Every variant item rendered on the current page (badges carry data-variant-key / data-variant-label). */
export function scanVariants(): VariantItem[] {
  const seen = new Set<string>();
  const out: VariantItem[] = [];
  document.querySelectorAll<HTMLElement>("[data-variant-key]").forEach((el) => {
    const key = el.dataset.variantKey!;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ key, label: el.dataset.variantLabel ?? key });
  });
  return out;
}

export function summarizeReviews(items: VariantItem[], r: VariantReviews): string {
  const by = (v?: VariantVerdict) => items.filter((i) => r[i.key] === v).map((i) => i.label);
  const line = (title: string, list: string[]) => `${title} (${list.length}): ${list.length ? list.join("; ") : "none"}`;
  return [line("Approved variants", by("approved")), line("Rejected variants", by("rejected")), line("Still to review", by(undefined))].join("\n");
}

/** Claude's recommendation for each new variant (2026-12-09). Amy can override each one. */
export type Recommendation = { verdict: VariantVerdict; reason: string };

const OFF_TONE_SECTION: Recommendation = {
  verdict: "rejected",
  reason: "Page templates fix each section's tone (R1, R13d), so this tone is never used.",
};

export function recommendFor(key: string): Recommendation {
  const [code, tone] = key.split(":");
  if (/^S\d+$/.test(code)) return OFF_TONE_SECTION;
  if (code === "C2" && tone === "light") return { verdict: "rejected", reason: "Glass is for dark bands only (X12); light bands use the thin-border card (X11)." };
  return { verdict: "approved", reason: "Components must work on both bands, so this tone is needed." };
}

/** Apply Claude's recommendation to every item not yet decided. */
export function acceptAllRecommendations(items: VariantItem[]) {
  const r = loadReviews();
  for (const it of items) if (!r[it.key]) r[it.key] = recommendFor(it.key).verdict;
  save(r);
}
