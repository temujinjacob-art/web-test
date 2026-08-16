import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function StepIndicator({ step, total, labels }: { step: number; total: number; labels: string[] }) {
  return (
    <div className="flex items-center justify-between gap-2">
      {labels.map((label, i) => {
        const index = i + 1;
        const complete = index < step;
        const active = index === step;
        return (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                complete && "border-blue bg-blue text-white",
                active && "border-blue text-blue",
                !complete && !active && "border-slate/25 text-slate-light"
              )}
            >
              {complete ? <Check className="h-4 w-4" /> : index}
            </div>
            <span
              className={cn(
                "hidden text-xs font-medium sm:block",
                active || complete ? "text-ink" : "text-slate-light"
              )}
            >
              {label}
            </span>
            {index < total && <div className={cn("h-0.5 flex-1", complete ? "bg-blue" : "bg-slate/15")} />}
          </div>
        );
      })}
    </div>
  );
}
