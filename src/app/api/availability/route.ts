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
      where: {
        date: { gte: rangeStart, lte: rangeEnd },
        status: { not: "CANCELLED" },
      },
      select: { date: true, timeSlot: true },
    }),
    prisma.blockedSlot.findMany({
      where: { date: { gte: rangeStart, lte: rangeEnd } },
      select: { date: true, timeSlot: true },
    }),
  ]);

  const taken = new Set(
    [...bookings, ...blockedSlots].map((b) => `${isoDate(b.date)}|${b.timeSlot}`)
  );

  const result = days.map((date) => {
    const dateKey = isoDate(date);
    return {
      date: dateKey,
      slots: TIME_SLOTS.map((slot) => ({
        slot,
        available: !taken.has(`${dateKey}|${slot}`),
      })),
    };
  });

  return NextResponse.json({ days: result });
}
