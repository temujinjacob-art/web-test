"use client";

import { Button } from "@/components/ui/Button";
import { PhotoUpload } from "./PhotoUpload";
import type { BookingFormState } from "./types";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate/25 px-4 py-2.5 text-ink outline-none focus:border-blue";

export function DetailsStep({
  state,
  onChange,
  onNext,
  onBack,
}: {
  state: BookingFormState;
  onChange: (patch: Partial<BookingFormState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const canContinue =
    state.name.trim().length > 1 &&
    state.phone.trim().length > 6 &&
    /\S+@\S+\.\S+/.test(state.email) &&
    state.address.trim().length > 4 &&
    state.zip.trim().length > 3 &&
    state.description.trim().length > 9;

  return (
    <div className="space-y-5">
      <h2 className="font-display text-xl font-bold text-ink">Your contact info</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <input
            className={inputClass}
            value={state.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </Field>
        <Field label="Phone number">
          <input
            className={inputClass}
            type="tel"
            value={state.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </Field>
      </div>

      <Field label="Email">
        <input
          className={inputClass}
          type="email"
          value={state.email}
          onChange={(e) => onChange({ email: e.target.value })}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
        <Field label="Service address">
          <input
            className={inputClass}
            value={state.address}
            onChange={(e) => onChange({ address: e.target.value })}
          />
        </Field>
        <Field label="ZIP code">
          <input className={inputClass} value={state.zip} onChange={(e) => onChange({ zip: e.target.value })} />
        </Field>
      </div>

      <Field label="Describe the issue">
        <textarea
          className={inputClass}
          rows={4}
          value={state.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="e.g. Kitchen sink drains slowly and gurgles when the dishwasher runs."
        />
      </Field>

      <PhotoUpload photos={state.photos} onChange={(photos) => onChange({ photos })} />

      <label className="flex items-start gap-2.5 text-sm text-slate">
        <input
          type="checkbox"
          checked={state.smsOptIn}
          onChange={(e) => onChange({ smsOptIn: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-slate/40"
        />
        Text me appointment confirmations and reminders
        <span className="text-slate-light">(SMS — test mode, no real message is sent)</span>
      </label>

      <div className="flex gap-3">
        <Button variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button variant="primary" size="lg" onClick={onNext} disabled={!canContinue}>
          Continue
        </Button>
      </div>
    </div>
  );
}
