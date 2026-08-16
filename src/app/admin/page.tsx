import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { isoDate } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { AdminNav } from "@/components/admin/AdminNav";
import { BookingCard, type AdminBooking } from "@/components/admin/BookingCard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      photos: true,
      payment: true,
      smsLogs: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  const counts = {
    pending: bookings.filter((b) => b.status === "PENDING").length,
    confirmed: bookings.filter((b) => b.status === "CONFIRMED").length,
    completed: bookings.filter((b) => b.status === "COMPLETED").length,
    emergency: bookings.filter((b) => b.urgency === "EMERGENCY").length,
  };

  const serialized: AdminBooking[] = bookings.map((b) => ({
    id: b.id,
    serviceName: b.serviceName,
    name: b.name,
    phone: b.phone,
    email: b.email,
    address: b.address,
    urgency: b.urgency,
    description: b.description,
    date: isoDate(b.date),
    timeSlot: b.timeSlot,
    status: b.status,
    smsOptIn: b.smsOptIn,
    depositCents: b.depositCents,
    photos: b.photos,
    payment: b.payment
      ? { status: b.payment.status, amountCents: b.payment.amountCents, cardLastFour: b.payment.cardLastFour }
      : null,
    smsLogs: b.smsLogs,
  }));

  return (
    <>
      <AdminNav />
      <Container className="py-10">
        <h1 className="font-display text-2xl font-bold text-ink">Incoming Jobs</h1>
        <p className="mt-1 text-sm text-slate">
          Every booking request submitted through the website, newest first.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Pending", value: counts.pending },
            { label: "Confirmed", value: counts.confirmed },
            { label: "Completed", value: counts.completed },
            { label: "Emergency", value: counts.emergency },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate/15 bg-white p-4">
              <p className="text-2xl font-bold text-ink">{stat.value}</p>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-light">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-4">
          {serialized.length === 0 && (
            <p className="rounded-xl border border-dashed border-slate/25 p-8 text-center text-slate">
              No bookings yet. Submit one through the public /book page to see it here.
            </p>
          )}
          {serialized.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      </Container>
    </>
  );
}
