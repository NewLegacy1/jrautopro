"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Wrench, Phone } from "lucide-react";
import Link from "next/link";

const HEADLINE_A = {
  line1: "THE LAST MECHANIC",
  line2: "YOU'LL EVER NEED.",
  accent: "line2",
};
const HEADLINE_B = {
  line1: "MASTER THE",
  line2: "MACHINE.",
  accent: "line2",
};

export default function Hero() {
  const headline = useMemo(
    () => (Math.random() < 0.5 ? HEADLINE_A : HEADLINE_B),
    []
  );

  return (
    <section className="relative min-h-[90vh] flex flex-col lg:flex-row lg:items-center justify-between gap-12 lg:gap-16 px-6 sm:px-10 lg:px-20 pt-24 pb-20 overflow-hidden">
      <motion.div
        className="max-w-2xl lg:max-w-none lg:flex-1 order-1"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full overflow-hidden ring-1 ring-white/10">
            <Image
              src="/logo.png"
              alt=""
              fill
              className="object-contain p-1"
              priority
              sizes="64px"
            />
          </div>
          <p className="text-lime font-mono text-sm tracking-[0.3em] uppercase">
            JR Autopro · Hamilton
          </p>
        </motion.div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.05]">
          {headline.line1}
          <br />
          <span className="text-lime">{headline.line2}</span>
        </h1>
        <motion.p
          className="mt-8 text-lg sm:text-xl text-neutral-400 max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Jagdish & Ahmed: Master Technicians. Honest pricing. Zero upselling.
          Hamilton&apos;s highest-rated mechanical lab.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Link
            href="#symptoms"
            className="cta-border-beam group relative inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-lime transition-colors hover:text-void hover:bg-lime focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-void"
          >
            <Wrench className="h-4 w-4" strokeWidth={1.8} />
            RUN DIAGNOSTIC
          </Link>
          <a
            href="tel:9059232002"
            className="inline-flex items-center gap-2 rounded-lg border border-amber/40 bg-amber/5 px-6 py-3.5 text-sm font-semibold text-amber transition-colors hover:bg-amber/20 hover:border-amber focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2 focus:ring-offset-void"
          >
            <Phone className="h-4 w-4" strokeWidth={1.8} />
            BOOK CALL
          </a>
        </motion.div>
      </motion.div>

      {/* Creative hero image: terminal slice + glow + scanlines */}
      <motion.div
        className="relative w-full lg:w-[48%] xl:w-[44%] lg:max-w-[540px] flex-shrink-0 order-2 min-w-0"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-image-frame relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] overflow-hidden">
          {/* Glow behind image */}
          <div
            className="absolute -inset-[1px] rounded-lg opacity-60"
            style={{
              background:
                "linear-gradient(135deg, rgba(190,242,100,0.25) 0%, transparent 50%, rgba(245,158,11,0.15) 100%)",
              filter: "blur(20px)",
            }}
          />
          {/* Angular clip: diagonal slice so it feels like a terminal panel */}
          <div
            className="absolute inset-0 rounded-lg overflow-hidden border border-white/10"
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 100% 100%, 8% 100%, 0 92%)",
              boxShadow:
                "inset 0 0 0 1px rgba(190,242,100,0.12), 0 0 40px rgba(190,242,100,0.08)",
            }}
          >
            <Image
              src="/572890095_17866311993478072_6945309057013074364_n.jpg"
              alt="JR Autopro mechanical lab — master technicians at work"
              fill
              className="object-cover object-center scale-105"
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
            />
            {/* Subtle scanline overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.06]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)",
              }}
            />
            {/* Grid bleed overlay for terminal feel */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(190,242,100,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(190,242,100,0.5) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            {/* Bottom-edge accent line (lime) */}
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(190,242,100,0.6) 20%, rgba(190,242,100,0.8) 50%, rgba(245,158,11,0.5) 80%, transparent)",
              }}
            />
          </div>
          {/* Corner bracket decoration */}
          <div
            className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-lime/40 rounded-bl"
            aria-hidden
          />
          <div
            className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-amber/30 rounded-tr"
            aria-hidden
          />
        </div>
      </motion.div>
    </section>
  );
}
