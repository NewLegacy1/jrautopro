"use client";

import { motion } from "framer-motion";
import {
  Wind,
  AlertTriangle,
  Battery,
  Gauge,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const symptoms = [
  {
    id: "suspension",
    title: "Squeaking / Bumpy?",
    link: "#specs",
    category: "Suspension & Steering",
    accent: "lime" as const,
    fix: "Jagdish's Fix: Full bushing and shock inspection. We don't replace what isn't broken.",
  },
  {
    id: "ac",
    title: "Blowing Heat?",
    link: "#specs",
    category: "A/C Repair",
    accent: "lime" as const,
    fix: "Jagdish's Fix: Refrigerant level and compressor check. Same-day diagnosis when possible.",
  },
  {
    id: "engine",
    title: "Warning Lights?",
    link: "#specs",
    category: "Engine Diagnostic",
    accent: "amber" as const,
    fix: "Jagdish's Fix: Code read and root-cause fix—no code clearing and send-away.",
  },
  {
    id: "transmission",
    title: "Slow Start?",
    link: "#specs",
    category: "Transmission & Battery",
    accent: "amber" as const,
    fix: "Jagdish's Fix: Load test and charging system check. Honest recommendation only.",
  },
];

const iconMap = {
  suspension: Gauge,
  ac: Wind,
  engine: AlertTriangle,
  transmission: Battery,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function SymptomSelector() {
  return (
    <section
      id="symptoms"
      className="relative px-6 sm:px-10 lg:px-20 py-24 scroll-mt-20"
    >
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={container}
      >
        <motion.div variants={item} className="mb-14">
          <p className="text-lime font-mono text-sm tracking-[0.2em] uppercase mb-2">
            First time here?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            The Symptom Selector
          </h2>
          <p className="mt-3 text-neutral-400 max-w-xl">
            Describe what you feel. We&apos;ll point you to the right fix—no
            jargon.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {symptoms.map((s) => {
            const Icon = iconMap[s.id as keyof typeof iconMap];
            return (
              <motion.div key={s.id} variants={item}>
                <Link
                  href={s.link}
                  className={`group block rounded-xl border p-6 sm:p-7 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                    s.accent === "lime"
                      ? "border-lime/20 hover:border-lime/50 hover:shadow-lime/10 bg-void"
                      : "border-amber/20 hover:border-amber/50 hover:shadow-amber/10 bg-void"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div
                        className={`inline-flex items-center gap-2 mb-3 ${
                          s.accent === "lime" ? "text-lime" : "text-amber"
                        }`}
                      >
                        <Icon className="h-5 w-5 shrink-0" strokeWidth={1.6} />
                        <span className="font-mono text-xs tracking-wider uppercase">
                          {s.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {s.title}
                      </h3>
                      <p className="text-sm text-neutral-500 group-hover:text-neutral-400 transition-colors line-clamp-2">
                        {s.fix}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-5 w-5 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all ${
                        s.accent === "lime" ? "text-lime" : "text-amber"
                      }`}
                      strokeWidth={1.6}
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
