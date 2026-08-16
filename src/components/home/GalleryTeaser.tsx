import Link from "next/link";
import { ArrowRight, Droplets, Flame, Hammer, Search, Sparkles, Wrench } from "lucide-react";
import { content } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const TILE_GRADIENTS = [
  "from-blue-dark to-blue",
  "from-ink to-ink-2",
  "from-accent-dark to-accent",
  "from-slate to-ink-2",
];

const TILE_ICONS = [Droplets, Flame, Search, Wrench, Hammer, Sparkles];

export function GalleryTeaser() {
  const items = content.gallery.slice(0, 4);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Recent Work"
            title="A look at jobs we've completed"
            description="No stock photos here — a sample of real problems we've solved across Ashford Bay."
          />
          <Link
            href="/gallery"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-blue transition-colors hover:text-blue-dark sm:inline-flex"
          >
            View full gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = TILE_ICONS[i % TILE_ICONS.length];
            return (
              <RevealItem key={item.caption}>
                <Link
                  href="/gallery"
                  className={`group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-5 shadow-lg transition-transform duration-300 hover:-translate-y-1 ${TILE_GRADIENTS[i % TILE_GRADIENTS.length]}`}
                >
                  <Icon className="absolute right-4 top-4 h-8 w-8 text-white/25 transition-transform duration-300 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <p className="relative text-sm font-medium leading-snug text-white">
                    {item.caption}
                  </p>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue"
          >
            View full gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
