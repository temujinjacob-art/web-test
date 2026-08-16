import type { Metadata } from "next";
import { Award, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { content } from "@/lib/content";
import { CtaBand } from "@/components/marketing/CtaBand";
import { StatsStrip } from "@/components/marketing/StatsStrip";

export const metadata: Metadata = {
  title: `About Us | ${content.business.yearsInBusiness} Years Serving ${content.business.serviceArea[0]}`,
  description: `The story behind ${content.business.name}: a locally owned, licensed plumbing crew serving ${content.business.serviceArea[0]} and nearby towns for ${content.business.yearsInBusiness} years, backed by upfront pricing and a workmanship guarantee.`,
};

const storyParagraphs = content.about.story.split("\n\n");

const stats = [
  { value: `${content.business.yearsInBusiness}`, label: "Years in Business", icon: <Award className="h-5 w-5" /> },
  { value: `${content.business.serviceArea.length}`, label: "Towns Served", icon: <MapPin className="h-5 w-5" /> },
  {
    value: `${content.about.guarantees.length}`,
    label: "Guarantees, in Writing",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  { value: content.business.licenseNumber, label: "License Number", icon: <CheckCircle2 className="h-5 w-5" /> },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">
              About {content.business.name}
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {content.about.headline}
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20">
        <Container>
          <StatsStrip stats={stats} />
        </Container>
      </section>

      {/* Story */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl space-y-5 text-lg leading-relaxed text-slate">
            {storyParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Guarantees */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">
              Our Promise
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              What you can count on, every visit
            </h2>
          </div>
          <RevealGroup className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            {content.about.guarantees.map((guarantee) => (
              <RevealItem key={guarantee}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-slate/15 bg-white p-5 shadow-sm">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-ink">{guarantee}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        eyebrow="Ready When You Are"
        title="Put 18 years of local know-how on your job"
        description="Book a job online and get a licensed Sterling Plumbing Co. technician on your schedule."
      />
    </>
  );
}
