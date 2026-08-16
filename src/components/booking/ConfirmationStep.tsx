"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { content, phoneHref } from "@/lib/content";

export function ConfirmationStep({
  result,
}: {
  result: { id: string; dateLabel: string; timeSlot: string };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center py-6 text-center"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
      >
        <CheckCircle2 className="h-16 w-16 text-emerald-500" />
      </motion.div>
      <h2 className="mt-4 font-display text-2xl font-bold text-ink">You're booked!</h2>
      <p className="mt-2 max-w-sm text-slate">
        {result.dateLabel}, {result.timeSlot}. Confirmation reference{" "}
        <span className="font-mono text-ink">{result.id.slice(0, 8)}</span>.
      </p>
      <p className="mt-3 max-w-sm text-sm text-slate-light">
        If you opted in to text updates, a confirmation SMS was simulated (test mode) — {content.business.name}{" "}
        will reach out to confirm details before the appointment.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button href="/" variant="primary">
          Back to Home
        </Button>
        <Button href={phoneHref} variant="outline" icon={<Phone className="h-4 w-4" />}>
          {content.business.phone}
        </Button>
      </div>
    </motion.div>
  );
}
