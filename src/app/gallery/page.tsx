import type { Metadata } from "next";
import { Bath, Flame, Layers, Search, ShowerHead, TreePine, Waves, Zap } from "lucide-react";
import type { ComponentType } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { content } from "@/lib/content";
import { CtaBand } from "@/components/marketing/CtaBand";

export const metadata: Metadata = {
  title: `Project Gallery | Completed Plumbing Work in ${content.business.serviceArea[0]}`,
  description: `A look at real jobs completed by ${content.business.name} — drain cleaning, water heater installs, leak repairs, repiping, and fixture upgrades across ${content.business.serviceArea.join(", ")}.`,
};

type Tile = { gradient: string; icon: ComponentType<{ className?: string }>; tall?: boolean };

const tiles: Tile[] = [
  { gradient: "from-blue to-ink-2", icon: Waves },
  { gradient: "from-accent to-ink", icon: Flame, tall: true },
  { gradient: "from-amber to-ink-2", icon: Search },
  { gradient: "from-ink to-accent-dark", icon: Zap },
  { gradient: "from-blue-dark to-ink", icon: Layers, tall: true },
  { gradient: "from-ink-2 to-blue", icon: ShowerHead },
  { gradient: "from-accent-dark to-ink-2", icon: TreePine },
  { gradient: "from-amber to-blue-dark", icon: Bath, tall: true },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">
              Portfolio
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Completed jobs, {content.business.serviceArea[0]} and beyond
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              A sampling of recent work from the Sterling Plumbing Co. crew — every job quoted
              flat-rate, finished clean, and backed by our workmanship guarantee.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Gallery grid */}
      <section className="py-20 sm:py-24">
        <Container>
          <RevealGroup className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {content.gallery.map((item, i) => {
              const tile = tiles[i % tiles.length];
              const Icon = tile.icon;
              return (
                <RevealItem key={item.caption} className="mb-6 break-inside-avoid">
                  <div
                    className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 shadow-sm ${tile.gradient} ${
                      tile.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    } flex flex-col justify-end`}
                  >
                    <Icon
                      className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 text-white/10 transition-transform duration-500 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="relative text-sm font-medium leading-relaxed text-white">
                      {item.caption}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </section>

      <CtaBand
        eyebrow="Like What You See"
        title="Your job could be the next one in this gallery"
        description="Book online and get a flat-rate quote before we start — the same standard behind every job pictured above."
      />
    </>
  );
}
