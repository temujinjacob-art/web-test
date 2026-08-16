import { BadgeCheck, Clock, DollarSign, ShieldCheck, Star } from "lucide-react";
import { content } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const ICONS = [ShieldCheck, Clock, Star, DollarSign, BadgeCheck];

export function TrustBar() {
  return (
    <div className="relative z-10 -mt-12 sm:-mt-14">
      <Container>
        <RevealGroup
          stagger={0.08}
          className="grid grid-cols-2 gap-3 rounded-2xl border border-slate/10 bg-white p-5 shadow-xl shadow-ink/5 sm:grid-cols-3 sm:p-6 lg:grid-cols-5"
        >
          {content.trustBar.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <RevealItem key={item} className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold leading-tight text-ink">
                  {item}
                </span>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </div>
  );
}
