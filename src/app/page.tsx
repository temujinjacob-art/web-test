import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";
import { FaqTeaser } from "@/components/home/FaqTeaser";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />

      <section className="bg-ink py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Customer Stories"
            title="Ashford Bay trusts Sterling"
            description="Real feedback from real jobs across the neighborhoods we serve."
            align="center"
            light
          />
          <div className="mt-12">
            <Testimonials />
          </div>
        </Container>
      </section>

      <GalleryTeaser />
      <FaqTeaser />
      <FinalCta />
    </>
  );
}
