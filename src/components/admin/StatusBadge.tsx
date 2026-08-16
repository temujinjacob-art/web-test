import { cn } from "@/lib/utils";

const STYLES: Record<string, string> = {
  PENDING: "bg-amber/15 text-amber",
  CONFIRMED: "bg-blue/15 text-blue-dark",
  COMPLETED: "bg-emerald-500/15 text-emerald-600",
  CANCELLED: "bg-slate/15 text-slate",
  SUCCEEDED: "bg-emerald-500/15 text-emerald-600",
  FAILED: "bg-accent/15 text-accent",
  SENT: "bg-emerald-500/15 text-emerald-600",
  QUEUED: "bg-amber/15 text-amber",
  STANDARD: "bg-slate/10 text-slate",
  URGENT: "bg-amber/15 text-amber",
  EMERGENCY: "bg-accent/15 text-accent",
};

export function StatusBadge({ label }: { label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
        STYLES[label] ?? "bg-slate/10 text-slate"
      )}
    >
      {label}
    </span>
  );
}
