"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { content } from "@/lib/content";
import { cn } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";

export function Testimonials() {
  const items = content.testimonials;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  function go(delta: number) {
    setDirection(delta);
    setIndex((i) => (i + delta + items.length) % items.length);
  }

  const current = items[index];

  return (
    <div>
      <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
        <Quote className="h-9 w-9 text-blue/50" />
        <div className="relative mt-4 min-h-[180px] sm:min-h-[150px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: 24 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 * direction }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-lg leading-relaxed text-offwhite/90">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-offwhite">
                    {current.name}
                  </p>
                  <p className="text-sm text-slate-light">
                    {current.neighborhood}
                  </p>
                </div>
                <StarRating rating={current.rating} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-offwhite transition-colors hover:bg-white/10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Go to testimonial ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-6 bg-blue" : "w-2 bg-white/25 hover:bg-white/40"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-offwhite transition-colors hover:bg-white/10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
