import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const VALID_STATUSES = new Set(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]);

export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/bookings/[id]">) {
  const { id } = await ctx.params;
  const { status } = await request.json();

  if (typeof status !== "string" || !VALID_STATUSES.has(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const updated = await prisma.booking.update({
    where: { id },
    data: { status },
  });

  return NextResponse.json(updated);
}
