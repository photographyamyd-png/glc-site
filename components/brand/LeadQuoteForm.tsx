"use client";

import { useId, useState } from "react";
import { Field } from "@/components/brand/forms";
import { btn, glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * F6 quote form, live version: same card as the guide's QuoteFormCard, but it posts to
 * /api/contact/ (name, optional phone, site address, one select, honeypot).
 */
export function LeadQuoteForm({
  t,
  title,
  selectLabel,
  options,
  submit,
  success,
  error,
  source,
  topic,
}: {
  t: Tone;
  title: string;
  selectLabel: string;
  options: readonly string[];
  submit: string;
  success: string;
  error: string;
  source: string;
  topic: string;
}) {
  const p = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          ...(get("phone") ? { phone: get("phone") } : {}),
          message: [`Topic: ${topic}`, `Site address: ${get("address")}`, `${selectLabel}: ${get("choice")}`].join("\n"),
          source,
          website: get("website"),
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as { ok?: boolean };
      setStatus(res.ok && payload.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={`${glc.card} ${glc.railTop} p-5 sm:p-8 ${tone(t, "shadow-[var(--glc-shadow-card)]", "shadow-[var(--glc-shadow-raised)]")}`}>
      <p className={`${glc.h3Sm} text-[color:var(--glc-ink)]`}>{title}</p>
      {status === "done" ? (
        <p className={`mt-5 ${glc.body} text-[color:var(--glc-ink)]`} role="status" aria-live="polite">
          {success}
        </p>
      ) : (
        <form className="mt-5 space-y-4" onSubmit={onSubmit}>
          <Field id={`${p}-name`} label="Name">
            <input id={`${p}-name`} name="name" required autoComplete="name" className={glc.input} />
          </Field>
          <Field id={`${p}-phone`} label="Phone" optional>
            <input id={`${p}-phone`} name="phone" type="tel" autoComplete="tel" className={glc.input} />
          </Field>
          <Field id={`${p}-address`} label="Site address">
            <input id={`${p}-address`} name="address" required autoComplete="street-address" className={glc.input} />
          </Field>
          <Field id={`${p}-choice`} label={selectLabel}>
            <select id={`${p}-choice`} name="choice" className={glc.input} defaultValue={options[0]}>
              {options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Field>
          <div className="hidden" aria-hidden>
            <label htmlFor={`${p}-website`}>Website</label>
            <input id={`${p}-website`} name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button type="submit" disabled={status === "sending"} className={`${btn("primary", "lg", "light")} w-full disabled:opacity-60`}>
            {status === "sending" ? "Sending…" : submit}
          </button>
          {status === "error" ? (
            <p className={glc.fieldError} role="alert">
              {error}
            </p>
          ) : (
            <p className={`${glc.small} text-[color:var(--glc-muted-light)]`}>We reply within one business day. No obligation.</p>
          )}
        </form>
      )}
    </div>
  );
}
