"use client";

import { motion } from "framer-motion";
import {
  Award,
  Cog,
  Thermometer,
  Sliders,
  Settings,
  Check,
} from "lucide-react";

const specs = [
  {
    icon: Award,
    title: "Certified Mechanic Status",
    detail: "Red Seal & OEM-trained. Your car meets the right hands.",
  },
  {
    icon: Cog,
    title: "Engine & Transmission Replacement",
    detail: "Full teardown and rebuild. No shortcuts.",
  },
  {
    icon: Thermometer,
    title: "Coolant Leak Detection",
    sub: "Precision Sensing",
    detail: "Pressure test and dye trace. We find the leak, not the guess.",
  },
  {
    icon: Sliders,
    title: "Exhaust & Steering Calibration",
    detail: "Alignment and exhaust integrity. Quiet ride, true steering.",
  },
  {
    icon: Settings,
    title: "General Diagnostics & Maintenance",
    detail: "Brakes, belts, fluids. Honest recommendations only.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const specItem = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0 },
};

export default function SpecSheet() {
  return (
    <section
      id="specs"
      className="relative px-6 sm:px-10 lg:px-20 py-24 scroll-mt-20"
    >
      <motion.div
        className="max-w-4xl mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={container}
      >
        <motion.div variants={specItem} className="mb-14">
          <p className="text-amber font-mono text-sm tracking-[0.2em] uppercase mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            The Spec Sheet
          </h2>
          <p className="mt-3 text-neutral-400 max-w-xl">
            Technical specs. No fluff. What we do, and how we do it.
          </p>
        </motion.div>

        <ul className="space-y-1">
          {specs.map((s) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.title}
                variants={specItem}
                className="group flex items-start gap-4 py-4 border-b border-white/5 last:border-0"
              >
                <div className="mt-0.5 rounded-lg bg-lime/10 p-2 text-lime group-hover:bg-lime/20 transition-colors">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-white">{s.title}</h3>
                    {s.sub && (
                      <span className="text-xs font-mono text-lime/80">
                        {s.sub}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-500 mt-0.5">{s.detail}</p>
                </div>
                <Check
                  className="h-5 w-5 shrink-0 text-lime/60"
                  strokeWidth={1.8}
                />
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </section>
  );
}
