import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content, getServiceBySlug, phoneHref } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceChecklist } from "@/components/services/ServiceChecklist";
import { ServiceCtaBand } from "@/components/services/ServiceCtaBand";
import { RelatedServices } from "@/components/services/RelatedServices";
import { getServiceIcon } from "@/components/services/service-icons";

export function generateStaticParams() {
  return content.services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.name,
    description: `${service.heroHeadline} ${service.longDescription.split("\n\n")[0]} Serving ${content.business.serviceArea.join(", ")} — call ${content.business.phone} or book online.`,
  };
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = getServiceIcon(service.slug);
  const paragraphs = service.longDescription.split("\n\n");
  const relatedServices = content.services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="border-b border-slate/10 bg-gradient-to-b from-mist to-offwhite py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue to-blue-dark text-offwhite shadow-md shadow-blue/20">
              <Icon className="h-7 w-7" strokeWidth={2} />
            </div>
            <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {service.heroHeadline}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`/book?service=${service.slug}`} variant="accent">
                Book This Service
              </Button>
              <Button href={phoneHref} variant="outline">
                Call {content.business.phone}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          {paragraphs.map((paragraph, i) => (
            <Reveal key={paragraph.slice(0, 24) + i} delay={i * 0.05}>
              <p className="mb-5 text-lg leading-relaxed text-slate">{paragraph}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="border-t border-slate/10 bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="What's included" title="What you get with this service" />
          <div className="mt-10">
            <ServiceChecklist bullets={service.bullets} />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
          <div className="mt-10">
            <Accordion items={service.faqs} />
          </div>
        </Container>
      </section>

      <RelatedServices services={relatedServices} />

      <ServiceCtaBand
        heading={`Ready to get your ${service.name.toLowerCase()} handled?`}
        description="Book online in a couple minutes, or call now and talk to a real person."
        bookHref={`/book?service=${service.slug}`}
      />
    </>
  );
}
