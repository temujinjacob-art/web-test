import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a Job",
  description: `Schedule ${content.business.name} for drain cleaning, water heater repair, leak detection, emergency plumbing, or repiping across ${content.business.serviceArea.join(", ")}.`,
};

export default async function BookPage({
  searchParams,
}: PageProps<"/book">) {
  const params = await searchParams;
  const serviceParam = params.service;
  const serviceSlug = Array.isArray(serviceParam) ? serviceParam[0] : serviceParam ?? null;

  return (
    <div className="bg-mist/40 py-12 sm:py-16">
      <Container className="max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Book a Job</h1>
          <p className="mt-2 text-slate">
            Takes about two minutes. We'll confirm your appointment before we head out.
          </p>
        </div>
        <div className="rounded-3xl border border-slate/15 bg-white p-6 shadow-sm sm:p-10">
          <BookingWizard initialServiceSlug={serviceSlug} />
        </div>
      </Container>
    </div>
  );
}
