import raw from "@/content/site-content.json";

export type ServiceContent = {
  slug: string;
  name: string;
  shortDescription: string;
  heroHeadline: string;
  longDescription: string;
  bullets: string[];
  faqs: { q: string; a: string }[];
};

export type SiteContent = {
  business: {
    name: string;
    tagline: string;
    phone: string;
    email: string;
    serviceArea: string[];
    yearsInBusiness: number;
    licenseNumber: string;
    address: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    emergencyCta: string;
  };
  trustBar: string[];
  services: ServiceContent[];
  about: {
    headline: string;
    story: string;
    guarantees: string[];
  };
  testimonials: { name: string; neighborhood: string; quote: string; rating: number }[];
  faq: { q: string; a: string }[];
  gallery: { caption: string }[];
  seo: {
    homeTitle: string;
    homeDescription: string;
    homeKeywords: string[];
  };
};

export const content = raw as SiteContent;

export function getServiceBySlug(slug: string): ServiceContent | undefined {
  return content.services.find((s) => s.slug === slug);
}

export const phoneHref = `tel:${content.business.phone.replace(/[^\d+]/g, "")}`;

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/service-area", label: "Service Area" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
