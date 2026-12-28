"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_URL, footerLegal } from "@/content/b300";
import { Arrow, ButtonLink } from "./ui";

/* Same fields, options and values as the form on neocloudz.com/contact. */
const interests = [
  { value: "on_demand_gpus", label: "On-Demand GPUs" },
  { value: "enterprise_bare_metal", label: "Enterprise / Bare Metal" },
  { value: "token_factory", label: "Token Factory" },
  { value: "weka_storage", label: "WEKA Storage" },
  { value: "technical_support", label: "Technical Support" },
  { value: "partnership", label: "Partnership & Other" },
];
const DEFAULT_INTEREST = "enterprise_bare_metal";
const budgets = [
  { value: "under_5k", label: "< $5k" },
  { value: "range_5k_20k", label: "$5k – $20k" },
  { value: "range_20k_100k", label: "$20k – $100k" },
  { value: "range_100k_500k", label: "$100k – $500k" },
  { value: "range_500k_plus", label: "$500k+" },
];
const MESSAGE_LIMIT = 800;
const privacy = footerLegal.find((l) => l.label === "Privacy");

type Field = "name" | "email";
type Errors = Partial<Record<Field, string>>;

const required: Record<Field, string> = {
  name: "Enter your full name",
  email: "Enter your work email",
};
const fields = Object.keys(required) as Field[];

function check(input: HTMLInputElement): string | undefined {
  if (!input.value.trim()) return required[input.name as Field];
  if (input.validity.typeMismatch) return "Enter a valid email, like name@company.com";
}

const control =
  "mt-2 block w-full rounded-xl border border-hair-strong bg-white/[0.03] px-4 text-base text-pearl transition-colors placeholder:text-smoke lg:px-3.5 hover:border-white/25 focus:border-green/60 focus:bg-white/[0.05] aria-invalid:border-[#ff8f8f]/70";

function TextField({
  name,
  label,
  error,
  onEdit,
  ...rest
}: {
  name: Field | "company";
  label: string;
  error?: string;
  onEdit?: (input: HTMLInputElement) => void;
  type?: string;
  autoComplete: string;
  placeholder: string;
  required?: boolean;
}) {
  const id = `reserve-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-silver">
        {label}
        {rest.required && <span aria-hidden className="text-green"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        maxLength={120}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onEdit?.(e.currentTarget)}
        className={`${control} h-12`}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ff9d9d]">
          {error}
        </p>
      )}
    </div>
  );
}

function InterestChannel() {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-medium text-silver">Interest channel</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {interests.map(({ value, label }) => (
          <label key={value} className="relative cursor-pointer">
            <input type="radio" name="interest" value={value} defaultChecked={value === DEFAULT_INTEREST} className="peer sr-only" />
            <span className="flex h-9 items-center whitespace-nowrap rounded-full border border-hair-strong bg-white/[0.03] px-3.5 text-[13px] font-medium text-silver transition-colors hover:border-white/25 hover:text-pearl peer-checked:border-green/60 peer-checked:bg-green/[0.12] peer-checked:text-green peer-focus-visible:outline-[1.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green">
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Capacity request form. It checks the details but has nowhere to send them yet:
 * connect it in `submit`, then replace the "not sent" message with a confirmation.
 */
export function ReserveForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [length, setLength] = useState(0);
  const [checked, setChecked] = useState(false);
  const message = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (checked) message.current?.focus();
  }, [checked]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const inputs = fields.map((f) => e.currentTarget.elements.namedItem(f) as HTMLInputElement);
    const found: Errors = {};
    for (const input of inputs) {
      const error = check(input);
      if (error) found[input.name as Field] = error;
    }
    setErrors(found);
    const first = inputs.find((input) => found[input.name as Field]);
    if (first) return first.focus();
    // TODO: send new FormData(e.currentTarget) to the API here.
    setChecked(true);
  }

  // A field already marked wrong clears as soon as it is right.
  const onEdit = (input: HTMLInputElement) => {
    const field = input.name as Field;
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: check(input) }));
  };

  return (
    <>
      {/* method="dialog" keeps details out of the URL if submitted before the page is ready */}
      <form method="dialog" noValidate onSubmit={submit} hidden={checked} aria-labelledby="reserve-title" className="mt-5 space-y-4">
        <InterestChannel />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="name" label="Full identity" autoComplete="name" placeholder="Ada Lovelace" required error={errors.name} onEdit={onEdit} />
          <TextField name="email" label="Work / domain email" type="email" autoComplete="email" placeholder="ada@acme.com" required error={errors.email} onEdit={onEdit} />
          <TextField name="company" label="Organization" autoComplete="organization" placeholder="Acme AI Inc." />
          <div>
            <label htmlFor="reserve-budget" className="text-sm font-medium text-silver">
              Monthly scale
            </label>
            <div className="relative">
              <select id="reserve-budget" name="budget" defaultValue="" className={`${control} h-12 cursor-pointer appearance-none pr-9`}>
                <option value="" className="bg-graphite">
                  Select range...
                </option>
                {budgets.map(({ value, label }) => (
                  <option key={value} value={value} className="bg-graphite">
                    {label}
                  </option>
                ))}
              </select>
              <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ash">
                <path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="reserve-message" className="text-sm font-medium text-silver">
              Mission specifications
            </label>
            <span aria-hidden className="tabular text-xs text-ash">
              {length} / {MESSAGE_LIMIT}
            </span>
          </div>
          <textarea
            id="reserve-message"
            name="message"
            rows={3}
            maxLength={MESSAGE_LIMIT}
            onChange={(e) => setLength(e.currentTarget.value.length)}
            placeholder="Tell us about your use case, cluster size, and deployment timeline..."
            className={`${control} resize-none py-3`}
          />
        </div>
        <button
          type="submit"
          className="group flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-green text-base font-extrabold tracking-[-0.01em] text-ink transition-colors duration-300 hover:bg-green-deep"
        >
          Initiate contact
          <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
        </button>
        <p className="text-sm leading-relaxed text-ash">
          Workload details are held strictly confidential. See our{" "}
          <a href={privacy?.href} target="_blank" rel="noopener noreferrer" className="text-silver underline decoration-white/25 underline-offset-4 hover:text-pearl">
            Privacy Policy
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </form>

      {checked && (
        <div ref={message} tabIndex={-1} role="status" className="mt-6 rounded-2xl border border-hair-strong bg-white/[0.03] p-6 outline-none">
          <p className="text-xl font-medium tracking-[-0.02em] text-pearl">Your request has not been sent.</p>
          <p className="mt-3 leading-relaxed text-ash">
            Online requests aren&rsquo;t open yet. Please reach our team through the contact page.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={CONTACT_URL}>Contact us</ButtonLink>
            <button type="button" onClick={() => setChecked(false)} className="cursor-pointer text-silver underline decoration-white/25 underline-offset-4 hover:text-pearl">
              Back to the form
            </button>
          </div>
        </div>
      )}
    </>
  );
}
