"use client";

import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 sm:px-10 lg:px-20 py-16 pb-safe">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-lime/10 border border-lime/20 px-4 py-2.5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              <span className="text-sm font-medium text-lime">
                Live Shop Status
              </span>
            </div>
            <p className="text-xl font-semibold text-white">
              Currently Accepting Bookings for Monday
            </p>
            <p className="text-sm text-neutral-500 mt-1">
              Call to confirm availability. Walk-ins welcome when capacity
              allows.
            </p>
          </div>

          <div>
            <p className="text-amber font-mono text-xs tracking-wider uppercase mb-4">
              Contact
            </p>
            <a
              href="tel:9059232002"
              className="inline-flex items-center gap-3 rounded-xl bg-amber/10 border border-amber/20 px-5 py-3.5 text-amber font-semibold transition-colors hover:bg-amber/20 hover:border-amber/40 focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2 focus:ring-offset-void"
            >
              <Phone className="h-5 w-5" strokeWidth={1.8} />
              (905) 923-2002
            </a>
            <p className="mt-4 text-sm text-neutral-500 flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              Hamilton, ON
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-neutral-600 text-sm">
            © {new Date().getFullYear()} JR Autopro. Engineering Trust.
          </p>
          <p className="text-neutral-600 text-sm font-mono">
            Jagdish & Ahmed · Master Technicians
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
