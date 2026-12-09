import { btn, glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Brand form pieces. The form card is always a white card (fields need a light surface), on a
 * yellow top rail; on dark bands it floats on the photo with a raised shadow.
 * Guide-only: the demo form has no action and its button does not submit.
 */

export function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={glc.label}>
        {label} {optional ? <span className="font-normal text-[color:var(--glc-muted-light)]">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className={glc.fieldError}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({ id, label, optional, error, defaultValue, type = "text" }: { id: string; label: string; optional?: boolean; error?: string; defaultValue?: string; type?: string }) {
  return (
    <Field id={id} label={label} optional={optional} error={error}>
      <input id={id} type={type} defaultValue={defaultValue} className={glc.input} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} />
    </Field>
  );
}

export function SelectInput({ id, label, options }: { id: string; label: string; options: readonly string[] }) {
  return (
    <Field id={id} label={label}>
      <select id={id} className={glc.input} defaultValue={options[0]}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Field>
  );
}

export function TextArea({ id, label }: { id: string; label: string }) {
  return (
    <Field id={id} label={label} optional>
      <textarea id={id} className={glc.input} />
    </Field>
  );
}

/** F6: quote form card (name, phone, site address, service needed). One form for every service page. */
export function QuoteFormCard({ t, idPrefix }: { t: Tone; idPrefix?: string }) {
  const p = idPrefix ?? `qf-${t}`;
  return (
    <div className={`${glc.card} ${glc.railTop} p-5 sm:p-8 ${tone(t, "shadow-[var(--glc-shadow-card)]", "shadow-[var(--glc-shadow-raised)]")}`}>
      <p className={`${glc.h3Sm} text-[color:var(--glc-ink)]`}>Request a free quote</p>
      <form className="mt-5 space-y-4" aria-label="Quote form example">
        <TextInput id={`${p}-name`} label="Name" />
        <TextInput id={`${p}-phone`} label="Phone" optional type="tel" />
        <TextInput id={`${p}-address`} label="Site address" />
        <SelectInput id={`${p}-type`} label="Service needed" options={["Excavation and site preparation", "Grading", "Foundations and civil", "Drainage and hardscaping", "Hauling and site clearing", "Snow removal", "Not sure yet"]} />
        <button type="button" className={`${btn("primary", "lg", "light")} w-full`}>
          Request my free quote
        </button>
        <p className={`${glc.small} text-[color:var(--glc-muted-light)]`}>We reply within one business day. No obligation.</p>
      </form>
    </div>
  );
}
