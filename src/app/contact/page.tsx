import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { content, phoneHref } from "@/lib/content";

export const metadata: Metadata = {
  title: `Contact Us | Reach ${content.business.name} in ${content.business.serviceArea[0]}`,
  description: `Get in touch with ${content.business.name}: call ${content.business.phone}, email ${content.business.email}, or book a job online. Serving ${content.business.serviceArea.join(", ")}.`,
};

const contactMethods = [
  {
    icon: Phone,
    label: "Call or Text",
    value: content.business.phone,
    href: phoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: content.business.email,
    href: `mailto:${content.business.email}`,
  },
  {
    icon: MapPin,
    label: "Address",
    value: content.business.address,
    href: undefined,
  },
];

const featuredTestimonials = content.testimonials.slice(0, 3);

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">
              Get In Touch
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Talk to {content.business.name}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              The fastest way onto our schedule is booking online. For general questions, a real
              person picks up the phone.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Booking CTA + contact info */}
      <section className="py-20 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-5">
          {/* Booking card */}
          <Reveal className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl bg-ink p-8 shadow-lg sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 10% 10%, color-mix(in srgb, var(--color-blue) 35%, transparent) 0%, transparent 45%), radial-gradient(circle at 90% 90%, color-mix(in srgb, var(--color-accent) 30%, transparent) 0%, transparent 45%)",
                }}
                aria-hidden="true"
              />
              <div className="relative">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber">
                  Fastest Way to Book
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-offwhite sm:text-4xl">
                  Book a job in minutes
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-light">
                  Tell us what&rsquo;s going on and pick a time window — no phone tag required.
                  We&rsquo;ll confirm your appointment and send a reminder before we&rsquo;re on
                  our way.
                </p>
                <div className="mt-8">
                  <Button href="/book" variant="accent" size="lg">
                    Book a Job
                  </Button>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-slate-light">
                  <Clock className="h-4 w-4 shrink-0 text-amber" />
                  Have a general question instead? Call or email us directly — see the details.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Contact info */}
          <RevealGroup className="flex flex-col gap-4 lg:col-span-2">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const body = (
                <div className="flex items-start gap-4 rounded-2xl border border-slate/15 bg-white p-5 shadow-sm transition-colors hover:border-blue/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-light">
                      {method.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">{method.value}</p>
                  </div>
                </div>
              );
              return (
                <RevealItem key={method.label}>
                  {method.href ? <a href={method.href}>{body}</a> : body}
                </RevealItem>
              );
            })}
            <RevealItem>
              <div className="rounded-2xl border border-slate/15 bg-white p-5 shadow-sm">
                <p className="flex items-start gap-2 text-sm leading-relaxed text-slate">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <span>
                    Emergency line is answered <strong className="text-ink">24/7, every day</strong>{" "}
                    — burst pipes and active leaks don&rsquo;t wait for business hours. Scheduled
                    jobs
                    are booked across {content.business.serviceArea.join(", ")}, with same-day
                    appointments available in most cases.
                  </span>
                </p>
              </div>
            </RevealItem>
          </RevealGroup>
        </Container>
      </section>

      {/* Social proof */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Before You Reach Out"
            title="What neighbors are saying"
            description="A few recent reviews from customers across our service area."
            align="center"
            className="mx-auto"
          />
          <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <RevealItem key={testimonial.name}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate/15 bg-white p-6 shadow-sm">
                  <StarRating rating={testimonial.rating} />
                  <p className="flex-1 text-sm leading-relaxed text-slate">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {testimonial.name}
                    <span className="font-normal text-slate-light"> · {testimonial.neighborhood}</span>
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
    </>
  );
}
