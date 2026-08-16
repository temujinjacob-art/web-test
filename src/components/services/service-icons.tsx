import { Waves, Flame, Radar, Siren, Wrench, type LucideIcon } from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  "drain-cleaning": Waves,
  "water-heater-repair-installation": Flame,
  "leak-detection": Radar,
  "emergency-plumbing-repair": Siren,
  "repiping-fixture-installation": Wrench,
};

export function getServiceIcon(slug: string): LucideIcon {
  return SERVICE_ICONS[slug] ?? Wrench;
}
