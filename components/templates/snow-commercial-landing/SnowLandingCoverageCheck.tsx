"use client";

import Link from "next/link";
import { useCallback, useId, useState } from "react";
import {
  SNOW_LANDING_COVERAGE,
  SNOW_LANDING_FINAL_CTA,
} from "@/lib/site/snow-commercial-landing-data";

/**
 * Compact coverage-check lead — posts to /api/contact/ with snow-commercial-landing source.
 * Name/email required by API; address goes in the message body.
 */
export function SnowLandingCoverageCheck() {
  const reactId = useId();
  const baseId = `snow-cover-${reactId.replace(/:/g, "")}`;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setStatus("submitting");
      setErrorMessage(null);

      try {
        const res = await fetch("/api/contact/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            message: `Coverage check — commercial snow.\nAddress: ${address.trim()}\nPlease confirm territory and follow up with a quote path.`,
            source: "snow-commercial-landing",
            website: hp,
          }),
        });

        const payload = (await res.json()) as { ok?: boolean; error?: string };

        if (res.status === 200 && payload.ok) {
          setStatus("success");
          setName("");
          setEmail("");
          setAddress("");
          setHp("");
          return;
        }

        setErrorMessage(payload.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      } catch {
        setErrorMessage("Network error. Check your connection and try again.");
        setStatus("error");
      }
    },
    [name, email, address, hp],
  );

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="border border-[color:var(--g200)] bg-white p-4 sm:p-5">
        <p className="font-serif text-xl font-bold uppercase tracking-tight text-ink">Coverage request sent</p>
        <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
          Thanks — we will confirm territory and follow up. For urgent storms call{" "}
          <a
            href={SNOW_LANDING_FINAL_CTA.phoneHref}
            className="font-semibold text-ink underline-offset-2 hover:underline"
          >
            {SNOW_LANDING_FINAL_CTA.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full min-h-[48px] border-2 border-[color:var(--g200)] bg-white px-3 py-2 font-sans text-sm text-ink outline-none ring-[color:var(--y)] focus-visible:ring-2";

  return (
    <form onSubmit={onSubmit} className="relative space-y-4" noValidate>
      <p className="font-sans text-sm leading-relaxed text-ink-muted sm:text-[15px]">{SNOW_LANDING_COVERAGE.prompt}</p>

      <div>
        <label htmlFor={`${baseId}-name`} className="eyebrow text-ink">
          Name
        </label>
        <input
          id={`${baseId}-name`}
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-email`} className="eyebrow text-ink">
          Work email
        </label>
        <input
          id={`${baseId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-address`} className="eyebrow text-ink">
          Commercial site address
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-stretch">
          <input
            id={`${baseId}-address`}
            name="address"
            autoComplete="street-address"
            required
            placeholder="Street, city"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={`${inputClass} mt-0 flex-1`}
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="cta-primary inline-flex min-h-[48px] shrink-0 items-center justify-center px-5 text-center text-[11px] font-semibold uppercase tracking-[0.12em] disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : SNOW_LANDING_COVERAGE.submitLabel}
          </button>
        </div>
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor={`${baseId}-website`}>Website</label>
        <input
          id={`${baseId}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
        />
      </div>

      {errorMessage ? (
        <p className="font-sans text-sm text-red-700" role="alert">
          {errorMessage} Or{" "}
          <Link href="#quote" className="underline underline-offset-2">
            request a full quote
          </Link>
          .
        </p>
      ) : null}
    </form>
  );
}
