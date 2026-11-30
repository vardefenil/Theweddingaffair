"use client";

const THEMES = [
  {
    num: "01",
    title: "EMOTION",
    tagline: "The Unrehearsed Moment",
    description:
      "We believe weddings are not fashion shoots; they are sacred family gatherings. We photograph the tear rolling down a father's cheek, the secret squeeze of hands under the mandap, and the uninhibited burst of laughter with childhood friends.",
  },
  {
    num: "02",
    title: "ARTISTRY",
    tagline: "Light, Tone & Composition",
    description:
      "Every frame is treated as a piece of fine art. From directional natural light to delicate film grain, we compose photographs with the patience and intentionality of an oil painting.",
  },
  {
    num: "03",
    title: "STORYTELLING",
    tagline: "A Narrative That Endures",
    description:
      "A wedding album is not a collection of isolated portraits; it is a visual symphony. We document the morning stillness, the evening fire, and the silent ride home into your new life together.",
  },
];

export function PhilosophySection() {
  return (
    <section className="w-full bg-[#F5F2EB] py-24 md:py-36 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-xl mb-16 md:mb-24">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium mb-3">
            Our Foundation
          </p>
          <h2
            className="font-serif text-[#191815] font-light text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Every Frame Has <span className="italic font-normal text-[#A58A5C]">A Feeling.</span>
          </h2>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {THEMES.map((theme) => (
            <div key={theme.num} className="flex flex-col border-t border-[#191815]/15 pt-8 group">
              <span
                className="font-serif text-5xl sm:text-6xl text-[#A58A5C]/40 font-light mb-4 group-hover:text-[#A58A5C] transition-colors duration-300"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {theme.num}
              </span>
              <h3
                className="font-serif text-2xl sm:text-3xl font-normal text-[#191815] tracking-wider uppercase mb-1"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {theme.title}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#A58A5C] font-sans mb-4">
                {theme.tagline}
              </p>
              <p className="font-sans text-[#6B6760] text-sm leading-relaxed font-light">
                {theme.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
