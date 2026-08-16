"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import { URGENCY_LABELS } from "@/lib/types";
import type { BookingFormState } from "./types";

export function ReviewStep({
  state,
  onBack,
  onBackToSchedule,
  onSubmitted,
}: {
  state: BookingFormState;
  onBack: () => void;
  onBackToSchedule: () => void;
  onSubmitted: (result: { id: string; dateLabel: string; timeSlot: string }) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isEmergency = state.urgency === "EMERGENCY";

  async function submit() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      if (res.status === 409) {
        setError(data.error);
        onBackToSchedule();
        return;
      }
      setError(data.error ?? "Something went wrong. Please try again.");
      return;
    }

    onSubmitted(data);
  }

  const rows: [string, string][] = [
    ["Service", state.serviceName],
    ["Urgency", URGENCY_LABELS[state.urgency]],
    ["When", isEmergency ? "ASAP — emergency dispatch" : `${formatDate(new Date(state.date + "T00:00:00"))}, ${state.timeSlot}`],
    ["Name", state.name],
    ["Phone", state.phone],
    ["Email", state.email],
    ["Address", `${state.address}, ${state.zip}`],
    ["Photos attached", String(state.photos.length)],
    ["Deposit", state.payment ? `$${(state.payment.amountCents / 100).toFixed(2)} paid (test mode)` : "Not paid — pay on arrival"],
  ];

  return (
    <div className="space-y-6">
      <h2 className="font-display text-xl font-bold text-ink">Review &amp; confirm</h2>

      <div className="divide-y divide-slate/10 rounded-2xl border border-slate/15 bg-white">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 px-5 py-3 text-sm">
            <span className="text-slate-light">{label}</span>
            <span className="text-right font-medium text-ink">{value}</span>
          </div>
        ))}
      </div>

      <p className="rounded-lg bg-mist px-4 py-3 text-sm text-slate">{state.description}</p>

      {error && <p className="text-sm text-accent">{error}</p>}

      <div className="flex gap-3">
        <Button variant="outline" size="lg" onClick={onBack} disabled={loading}>
          Back
        </Button>
        <Button variant="accent" size="lg" onClick={submit} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit Booking"}
        </Button>
      </div>
    </div>
  );
}
