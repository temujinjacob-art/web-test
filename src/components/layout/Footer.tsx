import Link from "next/link";
import { Droplet, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { content, phoneHref, NAV_LINKS } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-offwhite">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Business */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue text-white">
                <Droplet className="h-5 w-5" fill="currentColor" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-offwhite">
                {content.business.name}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-light">
              {content.business.tagline}
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={phoneHref}
                className="flex items-center gap-2 text-offwhite/90 transition-colors hover:text-blue"
              >
                <Phone className="h-4 w-4 shrink-0 text-blue" />
                {content.business.phone}
              </a>
              <a
                href={`mailto:${content.business.email}`}
                className="flex items-center gap-2 text-offwhite/90 transition-colors hover:text-blue"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue" />
                {content.business.email}
              </a>
              <p className="flex items-start gap-2 text-offwhite/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                {content.business.address}
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-offwhite/70">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-offwhite/90 transition-colors hover:text-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book"
                  className="text-offwhite/90 transition-colors hover:text-blue"
                >
                  Book a Job
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-offwhite/70">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {content.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-offwhite/90 transition-colors hover:text-blue"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area + guarantees */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-offwhite/70">
              Service Area
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-offwhite/90">
              {content.business.serviceArea.map((area, i) => (
                <li key={area}>
                  {area}
                  {i < content.business.serviceArea.length - 1 ? "," : ""}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-display text-sm font-bold uppercase tracking-widest text-offwhite/70">
              Our Guarantee
            </h3>
            <ul className="mt-4 space-y-2.5">
              {content.about.guarantees.slice(0, 2).map((guarantee) => (
                <li key={guarantee} className="flex items-start gap-2 text-sm text-offwhite/90">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <span>{guarantee}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-offwhite/60 sm:flex-row">
          <p>
            &copy; {year} {content.business.name} All rights reserved.
          </p>
          <p>License #{content.business.licenseNumber}</p>
        </div>
      </div>
    </footer>
  );
}
