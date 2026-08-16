import type { Metadata } from "next";
import { content } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceCtaBand } from "@/components/services/ServiceCtaBand";

const serviceNames = content.services.map((s) => s.name).join(", ");
const serviceAreaList = content.business.serviceArea.join(", ");

export const metadata: Metadata = {
  title: "Plumbing Services",
  description: `${content.business.name} offers ${serviceNames.toLowerCase()}, and more for homes and businesses throughout ${serviceAreaList}. Licensed, insured, and available 24/7 for emergencies.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-slate/10 bg-gradient-to-b from-mist to-offwhite py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Plumbing services built for real problems"
            description={`From a slow drain to a full repipe, our licensed team handles it all across ${serviceAreaList}. Straightforward pricing, clean work, and someone who actually answers the phone.`}
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {content.services.map((service) => (
              <RevealItem key={service.slug}>
                <ServiceCard service={service} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <ServiceCtaBand
        heading="Not sure which service you need?"
        description="Tell us what's going on and we'll point you in the right direction — no guesswork, no upsells."
      />
    </>
  );
}
