"use client";

import { useEffect, useState } from "react";
import {
  CONTENT_EVENT,
  CONTENT_RULES,
  PHONE_LENGTH_MAX,
  SITE_MEASURES,
  defaultRuleSelection,
  loadRuleSelection,
  ruleLimit,
  type PageMeasure,
  type RuleSelection,
} from "@/lib/brand/content-rules";

/** Current R picks (localStorage), kept in sync with the Choices panel. */
export function useRuleSelection(): RuleSelection {
  const [sel, setSel] = useState<RuleSelection>(defaultRuleSelection);
  useEffect(() => {
    const sync = () => setSel(loadRuleSelection());
    sync();
    window.addEventListener(CONTENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONTENT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return sel;
}

const th = "py-2 pr-3 font-[family-name:var(--glc-font-condensed)] text-[13px] uppercase tracking-[0.06em]";

/** R1–R13: each rule, its options and the current pick. */
export function ContentRulesTable() {
  const sel = useRuleSelection();
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-[14px] leading-snug">
        <thead>
          <tr className="border-b-2 border-[color:var(--glc-ink)]">
            <th className={th}>#</th>
            <th className={th}>Rule</th>
            <th className={th}>What it says</th>
            <th className={th}>Options</th>
            <th className={th}>Current pick</th>
          </tr>
        </thead>
        <tbody>
          {CONTENT_RULES.map((r) => {
            const picked = r.options.find((o) => o.id === sel[r.code]);
            return (
              <tr key={r.code} id={r.code.toLowerCase()} className="border-b border-[color:var(--glc-line)] align-top">
                <td className="py-3 pr-3 font-bold">{r.code}</td>
                <td className="py-3 pr-3 font-semibold">{r.title}</td>
                <td className="py-3 pr-3">{r.rule}</td>
                <td className="py-3 pr-3 text-[color:var(--glc-muted-light)]">{r.options.map((o) => o.label).join(" · ")}</td>
                <td className="py-3">
                  {picked?.label}
                  <span className="block text-[12px] font-semibold uppercase text-[color:var(--glc-muted-light)]">
                    {r.status === "approved" && sel[r.code] === r.proposed ? "Amy approved Dec 9" : sel[r.code] === r.proposed ? "Suggested, needs your pick" : "Changed from approved"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

type Cell = { text: string; ok?: boolean; rule?: string };

function cells(p: PageMeasure, sel: RuleSelection): Cell[] {
  const r1 = ruleLimit(sel, "R1") ?? 8;
  const r2 = ruleLimit(sel, "R2") ?? 9;
  const r3 = ruleLimit(sel, "R3") ?? 3;
  const r4 = ruleLimit(sel, "R4") ?? 5;
  const r10 = ruleLimit(sel, "R10") ?? 900;
  const sections: Cell =
    p.kind === "home"
      ? { text: `${p.sections} (max ${r2})`, ok: p.sections <= r2, rule: "R2" }
      : p.kind === "about"
        ? { text: `${p.sections} (min ${r3})`, ok: p.sections >= r3, rule: "R3" }
        : { text: `${p.sections} (max ${r1})`, ok: p.sections <= r1, rule: "R1" };
  const faqs: Cell = { text: `${p.faqs} (max ${r4})`, ok: p.faqs <= r4, rule: "R4" };
  const words: Cell = p.kind === "service" ? { text: `${p.words.toLocaleString("en-CA")} (max ${r10.toLocaleString("en-CA")})`, ok: p.words <= r10, rule: "R10" } : { text: p.words.toLocaleString("en-CA") };
  const phone: Cell = p.phonePx ? { text: `${p.phonePx.toLocaleString("en-CA")}px (max ${PHONE_LENGTH_MAX.toLocaleString("en-CA")})`, ok: p.phonePx <= PHONE_LENGTH_MAX, rule: "R10" } : { text: "short" };
  return [sections, faqs, words, phone];
}

/** "Site today vs these rules": PASS / FAIL per page, recomputed when a rule option is flipped. */
export function SiteCheckTable() {
  const sel = useRuleSelection();
  const rows = SITE_MEASURES.map((p) => ({ p, c: cells(p, sel) }));
  const failing = rows.filter((r) => r.c.some((x) => x.ok === false)).length;
  return (
    <div>
      <p className="glc-body">
        <strong className="font-semibold">{failing} of {rows.length} pages</strong> break at least one rule with the picks shown. Flip an R option in the Choices panel and this table updates.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-[14px] leading-snug">
          <thead>
            <tr className="border-b-2 border-[color:var(--glc-ink)]">
              <th className={th}>Page</th>
              <th className={th}>Sections</th>
              <th className={th}>FAQs</th>
              <th className={th}>Words</th>
              <th className={th}>Phone length</th>
              <th className={th}>Result</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, c }) => {
              const fails = c.filter((x) => x.ok === false);
              return (
                <tr key={p.path} className="border-b border-[color:var(--glc-line)] align-top">
                  <td className="py-3 pr-3">
                    <span className="font-semibold">{p.page}</span>
                    <span className="block font-mono text-[12px] text-[color:var(--glc-muted-light)]">{p.path}</span>
                  </td>
                  {c.map((x, i) => (
                    <td key={i} className={`py-3 pr-3 ${x.ok === false ? "font-semibold text-[#b3261e]" : ""}`}>
                      {x.text}
                      {x.ok === false ? <span className="block text-[12px] uppercase">Fails {x.rule}</span> : null}
                    </td>
                  ))}
                  <td className="py-3">
                    <span className={`inline-block px-2 py-1 text-[12px] font-bold uppercase ${fails.length ? "bg-[#b3261e] text-white" : "bg-[#1f7a3a] text-white"}`}>
                      {fails.length ? `Fail (${fails.length})` : "Pass"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[13px] text-[color:var(--glc-muted-light)]">
        Measured on 2026-12-09 at 1440px desktop and 390px phone. FAQs on the homepage include FAQ-style questions across its sections. Snow is this branch&apos;s preview version.
      </p>
    </div>
  );
}
