"use client";

import Link from "next/link";

interface LogoProps {
  light?: boolean;
  className?: string;
}

export function Logo({ light = false, className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-3.5 transition-all duration-300 ${className}`}
      aria-label="The Wedding Affairs - Home"
    >
      {/* Bespoke TWA Monogram Seal */}
      <div
        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 group-hover:scale-105 ${
          light
            ? "border-white/30 bg-white/5 text-white group-hover:border-[#A58A5C] group-hover:text-[#A58A5C]"
            : "border-[#191815]/20 bg-[#191815]/5 text-[#191815] group-hover:border-[#A58A5C] group-hover:text-[#A58A5C]"
        }`}
      >
        <span
          className="font-serif text-sm font-light tracking-[0.15em] ml-0.5"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          TWA
        </span>
      </div>

      {/* Editorial Wordmark */}
      <div className="flex flex-col">
        <span
          className={`font-serif text-lg sm:text-xl font-light tracking-[0.14em] uppercase leading-none transition-colors duration-300 ${
            light ? "text-white group-hover:text-[#A58A5C]" : "text-[#191815] group-hover:text-[#A58A5C]"
          }`}
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          The Wedding Affairs
        </span>
        <span
          className={`text-[8px] sm:text-[9px] uppercase tracking-[0.32em] font-sans font-medium mt-1 ${
            light ? "text-[#A58A5C]" : "text-[#A58A5C]"
          }`}
        >
          Cinematography &amp; Photography
        </span>
      </div>
    </Link>
  );
}
