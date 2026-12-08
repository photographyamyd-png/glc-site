"use client";

import { useCallback, useId, useState } from "react";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { snowBtn } from "@/components/snow/snow-ui";

const PROPERTY_TYPES = ["Plaza", "Industrial", "Office", "Multi-unit", "Other"] as const;

const inputClass =
  "mt-2 w-full min-h-[52px] border-2 border-[color:var(--g200)] bg-[color:var(--w)] px-3 py-2 font-sans text-base text-[color:var(--ink-deep)] outline-none focus:border-[color:var(--ink-deep)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]";

export function SnowQuoteForm() {
  const reactId = useId();
  const baseId = `snow-quote-${reactId.replace(/:/g, "")}`;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [propertyType, setPropertyType] = useState<(typeof PROPERTY_TYPES)[number]>("Plaza");
  const [hp, setHp] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const onSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setStatus("submitting");
      try {
        const message = [
          "Topic: seasonal-snow-contract",
          `Property address: ${address}`,
          `Property type: ${propertyType}`,
        ].join("\n");

        const res = await fetch("/api/contact/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            ...(phone.trim() ? { phone: phone.trim() } : {}),
            message,
            source: "snow-removal-hub",
            website: hp,
          }),
        });
        const payload = (await res.json()) as { ok?: boolean };
        if (res.status === 200 && payload.ok) {
          setStatus("success");
          setName("");
          setPhone("");
          setAddress("");
          setPropertyType("Plaza");
          setHp("");
          return;
        }
        setStatus("error");
      } catch {
        setStatus("error");
      }
    },
    [name, phone, address, propertyType, hp],
  );

  if (status === "success") {
    return (
      <p className="font-sans text-base text-[color:var(--ink-deep)]" role="status" aria-live="polite">
        {SNOW.finalCta.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input type="hidden" name="topic" value="seasonal-snow-contract" />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={hp}
        onChange={(ev) => setHp(ev.target.value)}
        className="absolute -left-[9999px] h-px w-px overflow-hidden border-0 p-0"
      />

      <div>
        <label htmlFor={`${baseId}-name`} className="font-sans text-sm font-semibold text-[color:var(--ink-deep)]">
          Name
        </label>
        <input
          id={`${baseId}-name`}
          name="name"
          autoComplete="name"
          required
          maxLength={120}
          value={name}
          onChange={(ev) => setName(ev.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-phone`} className="font-sans text-sm font-semibold text-[color:var(--ink-deep)]">
          Phone <span className="font-normal text-[color:var(--ink-muted)]">(optional)</span>
        </label>
        <input
          id={`${baseId}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={40}
          value={phone}
          onChange={(ev) => setPhone(ev.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-address`} className="font-sans text-sm font-semibold text-[color:var(--ink-deep)]">
          Property address
        </label>
        <input
          id={`${baseId}-address`}
          name="address"
          autoComplete="street-address"
          required
          maxLength={200}
          value={address}
          onChange={(ev) => setAddress(ev.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-type`} className="font-sans text-sm font-semibold text-[color:var(--ink-deep)]">
          Property type
        </label>
        <select
          id={`${baseId}-type`}
          name="propertyType"
          required
          value={propertyType}
          onChange={(ev) => setPropertyType(ev.target.value as (typeof PROPERTY_TYPES)[number])}
          className={inputClass}
        >
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {status === "error" ? (
        <p className="font-sans text-sm text-[color:var(--ink-deep)]" role="status" aria-live="polite">
          {SNOW.finalCta.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`${snowBtn.primaryLg} w-full disabled:opacity-60`}
      >
        {status === "submitting" ? "Sending…" : SNOW.finalCta.form.submit}
      </button>
    </form>
  );
}
