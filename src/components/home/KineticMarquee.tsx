"use client";

const MARQUEE_ITEMS = [
  "PRESERVING FEELINGS",
  "AHMEDABAD · GUJARAT",
  "AUTHENTIC CINEMA",
  "ARCHIVAL HEIRLOOMS",
  "WORLDWIDE COMMISSIONS",
  "FINE-ART PHOTOGRAPHY",
  "TURNING MOMENTS INTO ART",
  "TIMELESS LOVE STORIES",
];

export function KineticMarquee() {
  return (
    <div className="w-full bg-[#191815] py-5 border-y border-[#A58A5C]/20 overflow-hidden select-none">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, i) => (
          <div key={i} className="flex items-center mx-6">
            <span
              className="font-serif italic text-sm sm:text-base md:text-lg text-white/80 font-light tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {text}
            </span>
            <span className="text-[#A58A5C] text-xs ml-8">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
