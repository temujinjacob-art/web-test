"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import type { BookingFormState } from "./types";

type DayAvailability = { date: string; slots: { slot: string; available: boolean }[] };

export function ScheduleStep({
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
  const [days, setDays] = useState<DayAvailability[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>(state.date);

  useEffect(() => {
    fetch("/api/availability")
      .then((res) => res.json())
      .then((data) => {
        setDays(data.days);
        setLoading(false);
      });
  }, []);

  const selectedDay = days.find((d) => d.date === selectedDate);
  const canContinue = Boolean(state.date && state.timeSlot);

  if (loading) {
    return (
      <div className="flex justify-center py-16 text-slate">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-ink">Pick a date</h2>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
          {days.map((day) => {
            const hasOpening = day.slots.some((s) => s.available);
            const selected = selectedDate === day.date;
            const d = new Date(day.date + "T00:00:00");
            return (
              <button
                key={day.date}
                type="button"
                disabled={!hasOpening}
                onClick={() => {
                  setSelectedDate(day.date);
                  onChange({ date: day.date, timeSlot: null });
                }}
                className={cn(
                  "flex flex-col items-center rounded-lg border-2 py-2.5 text-sm transition-colors",
                  !hasOpening && "cursor-not-allowed border-slate/10 text-slate-light/50 line-through",
                  hasOpening && selected && "border-blue bg-blue/5 text-blue",
                  hasOpening && !selected && "border-slate/15 text-ink hover:border-slate/30"
                )}
              >
                <span className="text-[11px] uppercase">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                <span className="font-semibold">{d.getDate()}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedDay && (
        <div>
          <h2 className="font-display text-xl font-bold text-ink">
            Pick a time — {formatDate(new Date(selectedDay.date + "T00:00:00"))}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {selectedDay.slots.map((s) => (
              <button
                key={s.slot}
                type="button"
                disabled={!s.available}
                onClick={() => onChange({ timeSlot: s.slot })}
                className={cn(
                  "rounded-lg border-2 px-3 py-2.5 text-sm font-medium transition-colors",
                  !s.available && "cursor-not-allowed border-slate/10 text-slate-light/50 line-through",
                  s.available && state.timeSlot === s.slot && "border-blue bg-blue/5 text-blue",
                  s.available && state.timeSlot !== s.slot && "border-slate/15 text-ink hover:border-slate/30"
                )}
              >
                {s.slot}
              </button>
            ))}
          </div>
        </div>
      )}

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
