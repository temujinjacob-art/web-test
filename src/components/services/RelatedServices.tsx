import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceContent } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServiceIcon } from "./service-icons";

export function RelatedServices({ services }: { services: ServiceContent[] }) {
  if (services.length === 0) return null;

  return (
    <section className="border-t border-slate/10 bg-mist py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Explore more" title="Other ways we can help" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = getServiceIcon(service.slug);
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-slate/15 bg-white p-4 transition-colors duration-200 hover:border-blue/30 hover:bg-blue/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue/10 text-blue">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="flex-1 text-sm font-semibold text-ink">{service.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-light transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-blue" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
