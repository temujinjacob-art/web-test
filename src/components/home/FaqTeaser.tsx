import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { content } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function FaqTeaser() {
  const items = content.faq.slice(0, 4);

  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Questions"
          title="Answers before you even call"
          description="A few things customers ask most. Have something else on your mind?"
          align="center"
        />

        <RevealGroup className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <RevealItem key={item.q}>
              <div className="h-full rounded-2xl border border-slate/10 bg-white p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                    <HelpCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-ink">{item.q}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-colors hover:text-blue-dark"
          >
            See all frequently asked questions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
