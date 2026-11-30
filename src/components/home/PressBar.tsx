"use client";

const PUBLICATIONS = [
  { name: "VOGUE WEDDINGS", quote: "Pioneering a new era of quiet luxury and authentic storytelling in Indian wedding cinema." },
  { name: "HARPER'S BAZAAR", quote: "Cinematic, deeply emotional, and crafted with high-fashion editorial sensitivity." },
  { name: "WEDDINGSUTRA", quote: "Awarded among the top destination wedding filmmaking teams in the country." },
  { name: "WEDMEGOOD", quote: "The epitome of timeless bridal portraits and unscripted candid moments." },
  { name: "ELLE BRIDE", quote: "Photographs that feel like classic European fine-art magazines." },
];

export function PressBar() {
  return (
    <section className="w-full bg-[#191815] py-14 border-y border-white/10 text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 mb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[#A58A5C]" />
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium">
              Featured In & Recognized By
            </p>
          </div>
          <p className="text-white/40 text-[11px] uppercase tracking-[0.2em] font-sans font-light">
            International Press & Luxury Wedding Publications
          </p>
        </div>

        {/* Publications Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center text-center">
          {PUBLICATIONS.map((pub, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center group cursor-default transition-all duration-300"
            >
              <span
                className="font-serif text-lg sm:text-xl md:text-2xl text-white/70 group-hover:text-[#A58A5C] transition-colors duration-300 tracking-[0.15em] font-light"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {pub.name}
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/30 font-sans mt-1 group-hover:text-white/60 transition-colors">
                Press Feature
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
