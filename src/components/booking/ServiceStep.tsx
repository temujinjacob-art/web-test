"use client";

import { content } from "@/lib/content";
import { URGENCY_VALUES, URGENCY_LABELS, type Urgency } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Droplet, Flame, Radar, Siren, Wrench, Check } from "lucide-react";
import type { BookingFormState } from "./types";

const ICONS: Record<string, typeof Droplet> = {
  "drain-cleaning": Droplet,
  "water-heater-repair-installation": Flame,
  "leak-detection": Radar,
  "emergency-plumbing-repair": Siren,
  "repiping-fixture-installation": Wrench,
};

export function ServiceStep({
  state,
  onChange,
  onNext,
}: {
  state: BookingFormState;
  onChange: (patch: Partial<BookingFormState>) => void;
  onNext: () => void;
}) {
  const canContinue = Boolean(state.serviceSlug) && Boolean(state.urgency);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold text-ink">What do you need done?</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {content.services.map((service) => {
            const Icon = ICONS[service.slug] ?? Wrench;
            const selected = state.serviceSlug === service.slug;
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => onChange({ serviceSlug: service.slug, serviceName: service.name })}
                className={cn(
                  "flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-colors",
                  selected ? "border-blue bg-blue/5" : "border-slate/15 hover:border-slate/30"
                )}
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                    selected ? "bg-blue text-white" : "bg-mist text-ink"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-ink">{service.name}</p>
                  <p className="mt-0.5 text-sm text-slate">{service.shortDescription}</p>
                </div>
                {selected && <Check className="ml-auto h-5 w-5 shrink-0 text-blue" />}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="font-display text-xl font-bold text-ink">How urgent is it?</h2>
        <div className="mt-4 space-y-2">
          {URGENCY_VALUES.map((urgency: Urgency) => {
            const selected = state.urgency === urgency;
            return (
              <button
                key={urgency}
                type="button"
                onClick={() => onChange({ urgency })}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition-colors",
                  selected
                    ? urgency === "EMERGENCY"
                      ? "border-accent bg-accent/5"
                      : "border-blue bg-blue/5"
                    : "border-slate/15 hover:border-slate/30"
                )}
              >
                <span className="font-medium text-ink">{URGENCY_LABELS[urgency]}</span>
                {selected && (
                  <Check className={cn("h-5 w-5", urgency === "EMERGENCY" ? "text-accent" : "text-blue")} />
                )}
              </button>
            );
          })}
        </div>
        {state.urgency === "EMERGENCY" && (
          <p className="mt-3 rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent">
            For active flooding or no water right now, calling is faster than any form. You can still
            continue below to get a crew dispatched, or call {content.business.phone} directly.
          </p>
        )}
      </div>

      <Button variant="primary" size="lg" onClick={onNext} disabled={!canContinue} className="w-full justify-center sm:w-auto">
        Continue
      </Button>
    </div>
  );
}
