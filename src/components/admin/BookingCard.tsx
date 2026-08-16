"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Phone, Mail, MapPin, Image as ImageIcon } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { formatDate } from "@/lib/utils";
import type { BookingStatus } from "@/lib/types";

export type AdminBooking = {
  id: string;
  serviceName: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  urgency: string;
  description: string;
  date: string;
  timeSlot: string;
  status: string;
  smsOptIn: boolean;
  depositCents: number;
  photos: { id: string; url: string; filename: string }[];
  payment: { status: string; amountCents: number; cardLastFour: string } | null;
  smsLogs: { status: string; message: string }[];
};

const STATUS_OPTIONS: BookingStatus[] = ["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"];

export function BookingCard({ booking }: { booking: AdminBooking }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState(booking.status);

  function updateStatus(next: string) {
    setStatus(next);
    startTransition(async () => {
      await fetch(`/api/admin/bookings/${booking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      router.refresh();
    });
  }

  return (
    <div className="rounded-2xl border border-slate/15 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-bold text-ink">{booking.serviceName}</h3>
            <StatusBadge label={booking.urgency} />
          </div>
          <p className="mt-0.5 text-sm text-slate">
            {formatDate(new Date(booking.date + "T00:00:00"))} · {booking.timeSlot}
          </p>
        </div>
        <select
          value={status}
          disabled={isPending}
          onChange={(e) => updateStatus(e.target.value)}
          className="rounded-full border border-slate/25 px-3 py-1.5 text-sm font-medium text-ink"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 text-sm text-slate">
          <p className="font-semibold text-ink">{booking.name}</p>
          <p className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5" /> {booking.phone}
          </p>
          <p className="flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" /> {booking.email}
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> {booking.address}
          </p>
        </div>
        <div className="space-y-1.5 text-sm">
          <p className="text-slate">{booking.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {booking.payment && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-ink">
                Deposit ${(booking.payment.amountCents / 100).toFixed(2)} ·{" "}
                <StatusBadge label={booking.payment.status} /> · card •••• {booking.payment.cardLastFour}
              </span>
            )}
            {booking.smsOptIn && (
              <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-ink">
                SMS{" "}
                <StatusBadge label={booking.smsLogs[0]?.status ?? "QUEUED"} />
              </span>
            )}
          </div>
        </div>
      </div>

      {booking.photos.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate/10 pt-4">
          {booking.photos.map((photo) => (
            <a
              key={photo.id}
              href={photo.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-slate/15 px-2.5 py-1.5 text-xs text-slate hover:border-blue hover:text-blue"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              {photo.filename}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
