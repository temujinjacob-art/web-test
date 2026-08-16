import { CheckCircle2 } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function ServiceChecklist({ bullets }: { bullets: string[] }) {
  return (
    <RevealGroup className="grid gap-4 sm:grid-cols-2">
      {bullets.map((bullet) => (
        <RevealItem
          key={bullet}
          className="flex items-start gap-3 rounded-xl border border-slate/15 bg-white p-4"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue" strokeWidth={2} />
          <span className="leading-relaxed text-ink">{bullet}</span>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
