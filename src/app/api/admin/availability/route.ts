import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { TIME_SLOTS, BOOKING_WINDOW_DAYS, nextBookableDays } from "@/lib/availability";
import { isoDate } from "@/lib/utils";

export async function GET() {
  const days = nextBookableDays(BOOKING_WINDOW_DAYS);
  const rangeStart = days[0];
  const rangeEnd = new Date(days[days.length - 1]);
  rangeEnd.setHours(23, 59, 59, 999);

  const [bookings, blockedSlots] = await Promise.all([
    prisma.booking.findMany({
      where: { date: { gte: rangeStart, lte: rangeEnd }, status: { not: "CANCELLED" } },
      select: { date: true, timeSlot: true, name: true, serviceName: true },
    }),
    prisma.blockedSlot.findMany({
      where: { date: { gte: rangeStart, lte: rangeEnd } },
      select: { id: true, date: true, timeSlot: true, reason: true },
    }),
  ]);

  const bookedMap = new Map(bookings.map((b) => [`${isoDate(b.date)}|${b.timeSlot}`, b]));
  const blockedMap = new Map(blockedSlots.map((b) => [`${isoDate(b.date)}|${b.timeSlot}`, b]));

  const result = days.map((date) => {
    const dateKey = isoDate(date);
    return {
      date: dateKey,
      slots: TIME_SLOTS.map((slot) => {
        const key = `${dateKey}|${slot}`;
        const booked = bookedMap.get(key);
        const blocked = blockedMap.get(key);
        if (booked) return { slot, state: "booked" as const, label: `${booked.name} — ${booked.serviceName}` };
        if (blocked) return { slot, state: "blocked" as const, blockedSlotId: blocked.id };
        return { slot, state: "open" as const };
      }),
    };
  });

  return NextResponse.json({ days: result });
}
