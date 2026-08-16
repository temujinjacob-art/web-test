import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { TIME_SLOTS } from "@/lib/availability";

export async function GET() {
  const blocked = await prisma.blockedSlot.findMany({ orderBy: { date: "asc" } });
  return NextResponse.json(blocked);
}

export async function POST(request: Request) {
  const { date, timeSlot, reason } = await request.json();

  if (typeof date !== "string" || !TIME_SLOTS.includes(timeSlot)) {
    return NextResponse.json({ error: "Invalid date or time slot." }, { status: 400 });
  }

  const [y, m, d] = date.split("-").map(Number);
  const parsedDate = new Date(y, m - 1, d);

  const created = await prisma.blockedSlot.create({
    data: { date: parsedDate, timeSlot, reason: typeof reason === "string" ? reason : null },
  });

  return NextResponse.json(created);
}
