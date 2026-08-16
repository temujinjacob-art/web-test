import type { Metadata } from "next";
import Script from "next/script";
import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { content, phoneHref } from "@/lib/content";
import { CtaBand } from "@/components/marketing/CtaBand";

export const metadata: Metadata = {
  title: `FAQ | Pricing, Scheduling & Service Questions Answered`,
  description: `Answers to the most common questions about ${content.business.name} — pricing, emergency response times, service area, guarantees, and how to book a plumber.`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: content.faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <Script id="faq-schema" type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </Script>

      {/* Hero */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">
              Frequently Asked Questions
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Answers before you even have to call
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              Pricing, scheduling, guarantees, licensing — the questions we hear most from{" "}
              {content.business.serviceArea[0]} homeowners, answered straight.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Accordion */}
      <section className="py-20 sm:py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl">
            <Accordion items={content.faq} />
          </Reveal>
        </Container>
      </section>

      <CtaBand
        eyebrow="Still Have Questions?"
        title="Talk to a real plumber, not a script"
        description="Call us directly and we'll answer whatever the FAQ didn't cover."
        ctaLabel={content.business.phone}
        ctaHref={phoneHref}
        secondary={
          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-light">
            <Phone className="h-4 w-4" />
            Available 24/7 for emergencies
          </span>
        }
      />
    </>
  );
}
