"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { content, phoneHref } from "@/lib/content";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-16 pb-28 sm:pt-24 sm:pb-36">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-blue/20 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[-10%] h-[380px] w-[380px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-amber"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
            </span>
            24/7 Emergency Service &mdash; {content.business.serviceArea[0]} &amp; beyond
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-offwhite sm:text-5xl lg:text-6xl"
          >
            {content.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-light"
          >
            {content.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Button href="/book" variant="accent" size="lg">
              {content.hero.primaryCta}
            </Button>
            <Button
              href={phoneHref}
              variant="outline"
              size="lg"
              icon={<Phone className="h-4 w-4" />}
              className="border-white/25 text-offwhite hover:border-white hover:bg-white/10"
            >
              {content.hero.emergencyCta}
            </Button>
          </motion.div>
        </div>

        {/* animated pipe / water visual */}
        <div className="relative mx-auto h-[320px] w-full max-w-md sm:h-[380px]">
          <PipeVisual />
        </div>
      </div>
    </section>
  );
}

function PipeVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* concentric ripples behind the pipe */}
      <div className="absolute h-40 w-40 rounded-full border border-blue/30 animate-ripple" />
      <div
        className="absolute h-40 w-40 rounded-full border border-blue/30 animate-ripple"
        style={{ animationDelay: "0.8s" }}
      />
      <div
        className="absolute h-40 w-40 rounded-full border border-blue/30 animate-ripple"
        style={{ animationDelay: "1.6s" }}
      />

      <svg
        viewBox="0 0 400 400"
        className="relative h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pipeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <clipPath id="pipeClip">
            <path d="M 90 60 L 150 60 L 150 170 Q 150 210 190 210 L 300 210 L 300 340 L 240 340 L 240 270 Q 240 250 220 250 L 150 250 Q 90 250 90 190 Z" />
          </clipPath>
        </defs>

        {/* pipe body */}
        <path
          d="M 90 60 L 150 60 L 150 170 Q 150 210 190 210 L 300 210 L 300 340 L 240 340 L 240 270 Q 240 250 220 250 L 150 250 Q 90 250 90 190 Z"
          fill="url(#pipeGradient)"
          stroke="#0f172a"
          strokeWidth="4"
        />

        {/* flowing water inside the pipe, clipped */}
        <g clipPath="url(#pipeClip)">
          <motion.rect
            x="80"
            width="240"
            height="400"
            fill="url(#waterGradient)"
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          />
          {/* shimmering highlight streaks */}
          <motion.rect
            x="0"
            y="0"
            width="18"
            height="400"
            fill="#ffffff"
            opacity="0.18"
            animate={{ x: [90, 300, 90] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
          />
        </g>

        {/* pipe joints / fittings */}
        <rect x="78" y="48" width="84" height="18" rx="4" fill="#0f172a" />
        <rect x="282" y="322" width="72" height="18" rx="4" fill="#0f172a" />

        {/* drip from open pipe end */}
        <motion.circle
          cx="315"
          cy="345"
          r="5"
          fill="#60a5fa"
          animate={{ y: [0, 26, 0], opacity: [1, 0, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeIn" }}
        />
      </svg>

      {/* floating droplets accent */}
      <span className="absolute left-6 top-8 h-2.5 w-2.5 rounded-full bg-blue/60 animate-drip" />
      <span
        className="absolute right-10 top-16 h-2 w-2 rounded-full bg-blue/50 animate-drip"
        style={{ animationDelay: "1s" }}
      />
      <span
        className="absolute left-16 bottom-10 h-2 w-2 rounded-full bg-amber/60 animate-drip"
        style={{ animationDelay: "0.5s" }}
      />
    </div>
  );
}
