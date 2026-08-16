import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Flame,
  Hammer,
  Search,
  Siren,
  Wrench,
} from "lucide-react";
import { content } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const SERVICE_ICONS: Record<string, typeof Wrench> = {
  "drain-cleaning": Droplets,
  "water-heater-repair-installation": Flame,
  "leak-detection": Search,
  "emergency-plumbing-repair": Siren,
  "repiping-fixture-installation": Hammer,
};

export function ServicesGrid() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="Full-service plumbing, done right"
            description="From a dripping faucet to a full repipe, our licensed team handles it with upfront pricing and no surprises."
          />
          <Link
            href="/services"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-blue transition-colors hover:text-blue-dark sm:inline-flex"
          >
            View all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.map((service) => {
            const Icon = SERVICE_ICONS[service.slug] ?? Wrench;
            return (
              <RevealItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col rounded-2xl border border-slate/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl hover:shadow-blue/10"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {service.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue"
          >
            View all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
