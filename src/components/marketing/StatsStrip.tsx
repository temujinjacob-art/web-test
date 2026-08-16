import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export type Stat = {
  value: string;
  label: string;
  icon: ReactNode;
};

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
      {stats.map((stat) => (
        <RevealItem key={stat.label}>
          <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-slate/15 bg-white px-4 py-7 text-center shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue/10 text-blue">
              {stat.icon}
            </span>
            <span className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {stat.value}
            </span>
            <span className="text-xs font-medium uppercase tracking-wide text-slate-light sm:text-sm">
              {stat.label}
            </span>
          </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
