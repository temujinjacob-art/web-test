"use client";

import { useEffect, useState, useCallback } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { Container } from "@/components/ui/Container";
import { cn, formatDate } from "@/lib/utils";
import { Lock, LockOpen, Loader2 } from "lucide-react";

type SlotState =
  | { slot: string; state: "open" }
  | { slot: string; state: "booked"; label: string }
  | { slot: string; state: "blocked"; blockedSlotId: string };

type Day = { date: string; slots: SlotState[] };

export default function AdminAvailabilityPage() {
  const [days, setDays] = useState<Day[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/availability");
    const data = await res.json();
    setDays(data.days);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function toggle(dateKey: string, slot: SlotState) {
    const key = `${dateKey}|${slot.slot}`;
    setPendingKey(key);
    if (slot.state === "blocked") {
      await fetch(`/api/admin/blocked-slots/${slot.blockedSlotId}`, { method: "DELETE" });
    } else if (slot.state === "open") {
      await fetch("/api/admin/blocked-slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: dateKey, timeSlot: slot.slot }),
      });
    }
    await load();
    setPendingKey(null);
  }

  return (
    <>
      <AdminNav />
      <Container className="py-10">
        <h1 className="font-display text-2xl font-bold text-ink">Manage Availability</h1>
        <p className="mt-1 max-w-2xl text-sm text-slate">
          Click an open slot to block it (e.g. for a day off or personal appointment). Slots already booked
          by a customer are locked and shown for reference only.
        </p>

        {loading ? (
          <div className="mt-10 flex justify-center text-slate">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <div className="mt-8 space-y-3">
            {days.map((day) => (
              <div key={day.date} className="rounded-xl border border-slate/15 bg-white p-4">
                <p className="mb-3 font-semibold text-ink">{formatDate(new Date(day.date + "T00:00:00"))}</p>
                <div className="flex flex-wrap gap-2">
                  {day.slots.map((slot) => {
                    const key = `${day.date}|${slot.slot}`;
                    const isPending = pendingKey === key;
                    return (
                      <button
                        key={key}
                        disabled={slot.state === "booked" || isPending}
                        onClick={() => toggle(day.date, slot)}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                          slot.state === "open" && "border-slate/25 text-slate hover:border-blue hover:text-blue",
                          slot.state === "blocked" && "border-accent/30 bg-accent/10 text-accent",
                          slot.state === "booked" && "cursor-not-allowed border-mist bg-mist text-slate-light"
                        )}
                        title={slot.state === "booked" ? slot.label : undefined}
                      >
                        {slot.state === "blocked" ? (
                          <Lock className="h-3 w-3" />
                        ) : slot.state === "open" ? (
                          <LockOpen className="h-3 w-3" />
                        ) : null}
                        {slot.slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
