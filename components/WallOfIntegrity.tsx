"use client";

import { motion } from "framer-motion";

const reviewLines = [
  "COST HUNDREDS INSTEAD OF THOUSANDS",
  "INTEGRITY",
  "FIXED EVERY ONE PERFECTLY",
  "Jagdish is the reason I keep coming back",
  "No upselling—just honest work",
  "Hamilton's best-kept secret",
  "Master technician. Period.",
  "They treat your car like their own",
];

const fullMarqueeContent = [...reviewLines, ...reviewLines];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function WallOfIntegrity() {
  return (
    <section className="relative py-16 sm:py-24 lg:py-28 overflow-hidden">
      <motion.div
        className="text-center mb-16 px-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={container}
      >
        <motion.p
          variants={item}
          className="text-amber font-mono text-sm tracking-[0.2em] uppercase mb-2"
        >
          Social proof
        </motion.p>
        <motion.h2
          variants={item}
          className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
        >
          The Wall of Integrity
        </motion.h2>
      </motion.div>

      <div className="relative">
        <div className="flex w-max animate-marquee motion-reduce-none">
          {fullMarqueeContent.map((line, i) => {
            const isHighlight =
              line === "COST HUNDREDS INSTEAD OF THOUSANDS" ||
              line === "INTEGRITY" ||
              line === "FIXED EVERY ONE PERFECTLY";
            return (
              <div
                key={`${i}-${line}`}
                className="flex items-center shrink-0 mx-4 sm:mx-6"
              >
                <span
                  className={`whitespace-nowrap font-semibold ${
                    isHighlight
                      ? "text-2xl sm:text-3xl md:text-4xl text-lime"
                      : "text-lg sm:text-xl text-neutral-500"
                  }`}
                >
                  {line}
                </span>
                <span className="text-lime/50 mx-2 text-2xl">·</span>
              </div>
            );
          })}
        </div>
      </div>

      <motion.p
        className="text-center text-neutral-500 text-sm mt-12 px-6 max-w-md mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Real words from real customers. No incentives, no scripts.
      </motion.p>
    </section>
  );
}
