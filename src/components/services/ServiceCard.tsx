import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceContent } from "@/lib/content";
import { getServiceIcon } from "./service-icons";

export function ServiceCard({ service }: { service: ServiceContent }) {
  const Icon = getServiceIcon(service.slug);

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate/15 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl hover:shadow-blue/10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue/10 to-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue to-blue-dark text-offwhite shadow-md shadow-blue/20">
        <Icon className="h-7 w-7" strokeWidth={2} />
      </div>
      <h3 className="relative mt-6 font-display text-xl font-bold text-ink">{service.name}</h3>
      <p className="relative mt-3 flex-1 leading-relaxed text-slate">{service.shortDescription}</p>
      <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-transform duration-300 group-hover:gap-2.5">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
