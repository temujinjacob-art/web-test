import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function DELETE(_request: Request, ctx: RouteContext<"/api/admin/blocked-slots/[id]">) {
  const { id } = await ctx.params;
  await prisma.blockedSlot.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
