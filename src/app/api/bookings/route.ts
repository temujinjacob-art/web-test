import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";
import { isBookableDay } from "@/lib/availability";
import { formatDate, isoDate } from "@/lib/utils";
import { sendSms, bookingConfirmationMessage } from "@/lib/sms";
import { content } from "@/lib/content";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid booking details." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const isEmergency = data.urgency === "EMERGENCY";

  let bookingDate: Date;
  if (isEmergency && !data.date) {
    bookingDate = new Date();
  } else {
    if (!data.date) {
      return NextResponse.json({ error: "A date is required." }, { status: 400 });
    }
    const [y, m, d] = data.date.split("-").map(Number);
    bookingDate = new Date(y, m - 1, d);
    if (!isBookableDay(bookingDate)) {
      return NextResponse.json({ error: "That date is not bookable (closed Sundays)." }, { status: 400 });
    }
  }

  const timeSlot = isEmergency ? data.timeSlot ?? "ASAP — dispatching next available crew" : data.timeSlot!;

  const booking = await prisma.$transaction(async (tx) => {
    if (!isEmergency) {
      const conflict = await tx.booking.findFirst({
        where: {
          date: bookingDate,
          timeSlot,
          status: { not: "CANCELLED" },
        },
      });
      const blocked = await tx.blockedSlot.findFirst({
        where: { date: bookingDate, timeSlot },
      });
      if (conflict || blocked) {
        throw new Error("SLOT_TAKEN");
      }
    }

    const created = await tx.booking.create({
      data: {
        serviceSlug: data.serviceSlug,
        serviceName: data.serviceName,
        name: data.name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        zip: data.zip,
        urgency: data.urgency,
        description: data.description,
        date: bookingDate,
        timeSlot,
        status: data.payment ? "CONFIRMED" : "PENDING",
        smsOptIn: data.smsOptIn,
        depositCents: data.payment?.amountCents ?? 0,
        photos: {
          create: data.photos.map((p) => ({ filename: p.filename, url: p.url })),
        },
      },
    });

    if (data.payment) {
      await tx.payment.create({
        data: {
          bookingId: created.id,
          amountCents: data.payment.amountCents,
          status: "SUCCEEDED",
          stubReference: data.payment.stubReference,
          cardLastFour: data.payment.cardLastFour,
        },
      });
    }

    return created;
  }).catch((err) => {
    if (err instanceof Error && err.message === "SLOT_TAKEN") return null;
    throw err;
  });

  if (!booking) {
    return NextResponse.json(
      { error: "That time slot was just booked by someone else. Please pick another." },
      { status: 409 }
    );
  }

  if (data.smsOptIn) {
    const message = bookingConfirmationMessage({
      businessName: content.business.name,
      serviceName: data.serviceName,
      dateLabel: isEmergency ? "today (emergency dispatch)" : formatDate(bookingDate),
      timeSlot,
    });
    const smsResult = await sendSms(data.phone, message);
    await prisma.smsLog.create({
      data: {
        bookingId: booking.id,
        toPhone: data.phone,
        message,
        status: smsResult.status,
      },
    });
  }

  return NextResponse.json({
    id: booking.id,
    dateLabel: isEmergency ? "Today — emergency dispatch" : formatDate(bookingDate),
    timeSlot,
    dateKey: isoDate(bookingDate),
  });
}
