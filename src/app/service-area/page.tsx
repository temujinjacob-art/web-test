import type { Metadata } from "next";
import { Droplet, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { content } from "@/lib/content";
import { CtaBand } from "@/components/marketing/CtaBand";

const homeCity = content.business.serviceArea[0] ?? content.business.name;

export const metadata: Metadata = {
  title: `Service Area | Plumbers Covering ${homeCity} & Nearby Towns`,
  description: `See the full Sterling Plumbing Co. service area: ${content.business.name} provides licensed plumbing service across ${content.business.serviceArea.join(", ")}. Find out if you're in our coverage zone.`,
};

const areaNotes: Record<string, string> = {
  "Ashford Bay":
    "Our home base — the fastest response times and the widest slate of same-day availability start here.",
  "Milbrook Heights":
    "Drain cleaning and water heater calls across a mix of new builds and older homes.",
  "Cape Rowan":
    "Leak detection and hydro-jetting are frequent calls out this way, usually handled same-day.",
  Thornfield:
    "Round-the-clock emergency response for burst pipes and active leaks.",
  "Harlow Crossing":
    "Repiping specialists for the area's mid-century homes and original galvanized lines.",
  "Elderwood Park":
    "Fixture installs and remodel plumbing for the neighborhood's newer construction.",
};

const accentClasses = ["bg-blue/10 text-blue", "bg-accent/10 text-accent", "bg-amber/20 text-amber"];

function mapPoints() {
  const towns = content.business.serviceArea;
  const radius = 40;
  return towns.map((town, i) => {
    const angle = (-90 + (360 / towns.length) * i) * (Math.PI / 180);
    return {
      town,
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
    };
  });
}

export default function ServiceAreaPage() {
  const points = mapPoints();

  return (
    <>
      {/* Hero */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">
              Where We Work
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Service Area: {content.business.name} in {homeCity}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              Licensed plumbers on call across {homeCity} and the surrounding towns. If your
              address falls anywhere near the map below, we&rsquo;ve probably already been to
              your street.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Coverage map */}
      <section className="py-20 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="absolute h-full w-full rounded-full border border-blue/15" />
                <span className="absolute h-2/3 w-2/3 rounded-full border border-blue/20" />
                <span className="absolute h-1/3 w-1/3 rounded-full border border-blue/25" />
                <span className="absolute h-1/3 w-1/3 animate-ripple rounded-full bg-blue/20" />
                <span
                  className="absolute h-1/3 w-1/3 animate-ripple rounded-full bg-blue/20"
                  style={{ animationDelay: "1.1s" }}
                />
              </div>
              <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue text-white shadow-lg shadow-blue/30">
                <Droplet className="h-7 w-7" fill="currentColor" />
              </div>
              {points.map((p) => (
                <div
                  key={p.town}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-accent shadow-md ring-1 ring-slate/10">
                    <MapPin className="h-4.5 w-4.5" fill="currentColor" />
                  </span>
                  <span className="whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm ring-1 ring-slate/10">
                    {p.town}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Coverage"
              title="One dispatch hub, six neighborhoods covered"
              description="Trucks stage out of Ashford Bay so every town on our list gets the same response time, the same flat-rate pricing, and the same licensed crew — not a subcontractor who's never seen your street."
            />
          </div>
        </Container>
      </section>

      {/* Town grid */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Full Coverage List"
            title="Towns we serve"
            description="Not sure if you're in range? If your town is listed below, we're already there — and if it's not, give us a call anyway."
            align="center"
            className="mx-auto"
          />
          <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.business.serviceArea.map((town, i) => (
              <RevealItem key={town}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate/15 bg-white p-6 shadow-sm">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full ${accentClasses[i % accentClasses.length]}`}
                  >
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{town}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">
                      {areaNotes[town] ?? `Licensed plumbing service throughout ${town}.`}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        eyebrow="In Your Neighborhood"
        title="See your address on the schedule"
        description="Book a job online and we'll confirm a time window across any town in our service area."
      />
    </>
  );
}
