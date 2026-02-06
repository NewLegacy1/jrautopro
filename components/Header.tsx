"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-void/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 sm:px-10 lg:px-20 h-16 sm:h-18">
        <Link
          href="#"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-void rounded-lg"
          aria-label="JR Autopro home"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 shrink-0">
            <Image
              src="/logo.png"
              alt="JR Autopro"
              fill
              className="object-contain"
              priority
              sizes="40px"
            />
          </div>
          <span className="font-semibold text-white text-sm sm:text-base tracking-tight">
            JR Autopro
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <a
            href="tel:9059232002"
            className="min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 inline-flex items-center justify-center text-xs sm:text-sm font-medium text-neutral-400 hover:text-lime transition-colors px-3 py-2 rounded-lg hover:bg-lime/5"
            aria-label="Call (905) 923-2002"
          >
            (905) 923-2002
          </a>
        </nav>
      </div>
    </header>
  );
}
