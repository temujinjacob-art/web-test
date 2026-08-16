import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({
  eyebrow,
  title,
  description,
  ctaLabel = "Book a Job",
  ctaHref = "/book",
  secondary,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondary?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, color-mix(in srgb, var(--color-blue) 35%, transparent) 0%, transparent 45%), radial-gradient(circle at 85% 80%, color-mix(in srgb, var(--color-accent) 30%, transparent) 0%, transparent 45%)",
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-3xl font-bold tracking-tight text-offwhite sm:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-lg leading-relaxed text-slate-light">{description}</p>
          )}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={ctaHref} variant="accent" size="lg">
              {ctaLabel}
            </Button>
            {secondary}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
