import { NextResponse } from "next/server";
import { depositSchema } from "@/lib/validation";
import { processDeposit } from "@/lib/payments";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = depositSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: parsed.error.issues[0]?.message ?? "Invalid payment details." },
      { status: 400 }
    );
  }

  const result = await processDeposit(parsed.data);

  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    stubReference: result.stubReference,
    cardLastFour: result.cardLastFour,
    amountCents: parsed.data.amountCents,
  });
}
