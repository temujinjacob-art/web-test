import { Phone } from "lucide-react";
import { content, phoneHref } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/10 blur-3xl" />
      </div>
      <Container className="relative text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-offwhite sm:text-4xl">
            Ready to get it fixed right?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-light">
            Book online in a couple minutes, or call now if it can&rsquo;t wait &mdash;
            our team is standing by 24/7 for {content.business.serviceArea[0]}{" "}
            and the surrounding area.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/book" variant="accent" size="lg">
              {content.hero.primaryCta}
            </Button>
            <Button
              href={phoneHref}
              variant="outline"
              size="lg"
              icon={<Phone className="h-4 w-4" />}
              className="border-white/25 text-offwhite hover:border-white hover:bg-white/10"
            >
              {content.business.phone}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
