"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, X } from "lucide-react";
import { content, phoneHref } from "@/lib/content";

export function EmergencyBanner() {
  const [dismissed, setDismissed] = useState(false);

  return (
    <AnimatePresence initial={false}>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden bg-accent text-white"
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-3 px-4 py-2 text-sm sm:px-6 lg:px-8">
            <p className="flex flex-1 items-center justify-center gap-2 text-center font-medium sm:flex-none">
              <span aria-hidden="true">🚨</span>
              <span>
                Plumbing emergency? We answer{" "}
                <span className="font-semibold">24/7</span>.
              </span>
              <a
                href={phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-semibold underline-offset-2 transition-colors hover:bg-white/25 hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                {content.business.phone}
              </a>
            </p>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss emergency banner"
              className="shrink-0 rounded-full p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
