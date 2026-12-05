import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-xl border border-input bg-white px-4 py-3 text-base text-ink placeholder:text-muted-foreground/70 transition-colors focus:border-forest focus:outline-hidden focus:ring-2 focus:ring-forest/20 aria-invalid:border-destructive";

export function Field({
  id,
  label,
  optional = false,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-forest">
        {label} {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function fieldA11y(id: string, error?: string) {
  return error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
}

export function ChoiceCards<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  columns = "sm:grid-cols-2",
}: {
  name: string;
  legend: string;
  options: { value: T; label: string; hint?: string }[];
  value: T | "";
  onChange: (v: T) => void;
  error?: string | undefined;
  columns?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-semibold text-forest">{legend}</legend>
      <div className={cn("grid gap-3", columns)}>
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-xl border bg-white px-4 py-3 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-forest/30",
              value === o.value ? "border-forest bg-sage-soft" : "border-input hover:border-forest/50",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-1 size-4 accent-forest"
            />
            <span>
              <span className="block font-medium text-ink">{o.label}</span>
              {o.hint ? <span className="block text-sm text-muted-foreground">{o.hint}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export const statusMessages = {
  duplicate: "We received a request from this number a moment ago. There is no need to send it again — we will be in touch.",
  rate_limited: "Too many requests have been sent from this number. Please try again later.",
  invalid: "Some details could not be accepted. Please check the form and try again.",
  error: "Sorry, your request could not be sent right now. Please try again in a little while.",
} as const;
