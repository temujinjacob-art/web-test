import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { phoneHref, content } from "@/lib/content";

export function ServiceCtaBand({
  heading,
  description,
  bookHref = "/book",
}: {
  heading: string;
  description: string;
  bookHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue/20 via-transparent to-accent/10"
      />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-offwhite sm:text-4xl">
          {heading}
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-slate-light">{description}</p>
        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <Button href={bookHref} variant="accent" size="lg">
            Book This Service
          </Button>
          <Button
            href={phoneHref}
            variant="outline"
            size="lg"
            className="border-slate-light/30 text-offwhite hover:border-offwhite hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            Call {content.business.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}
