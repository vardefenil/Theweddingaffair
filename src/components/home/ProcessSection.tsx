"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Film, Clock, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Story Discovery",
    subtitle: "Private Consultation",
    description:
      "Every love story has an unspoken rhythm. We begin with an intimate conversation to understand your family traditions, the aesthetic of your venues, and what matters most to your hearts.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Lighting & Architectural Scouting",
    subtitle: "Bespoke Visual Direction",
    description:
      "Weeks before your celebration, we analyze your palace courtyards, mandaps, and ballrooms to calculate natural sun angles, candlelit shadows, and optimal portrait backdrops.",
    icon: Clock,
  },
  {
    number: "03",
    title: "Documentary Capture",
    subtitle: "Unobtrusive & Authentic",
    description:
      "During your wedding days, our team moves with quiet discretion. No stiff poses or intrusive cameras — we blend in seamlessly to capture tears, laughter, and fleeting touches as they happen.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "The Handcrafted Legacy",
    subtitle: "Master Grading & Heirlooms",
    description:
      "Within 48 hours, receive an editorial teaser reel for social sharing. Your final package includes bespoke Italian leather-bound albums and an internationally graded 4K cinematic film.",
    icon: Film,
  },
];

const DELIVERABLES = [
  {
    title: "48-Hour Social Teaser",
    desc: "A vertical cinematic 60-second teaser reel delivered right after your pheras for immediate sharing.",
  },
  {
    title: "4K Director's Cut Cinema",
    desc: "A feature-length film with pristine audio recording of vows, speeches, and bespoke musical grading.",
  },
  {
    title: "Handcrafted Italian Leather Album",
    desc: "Archival cotton-rag fine-art paper bound in genuine full-grain leather, made to last 100+ years.",
  },
  {
    title: "Archival Cloud Gallery",
    desc: "Private high-speed online vault with full print release and guest download permissions.",
  },
];

export function ProcessSection() {
  return (
    <section className="w-full bg-[#EAE5DC] py-20 md:py-32 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#A58A5C]" />
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium">
              The Client Experience
            </p>
            <span className="w-8 h-[1px] bg-[#A58A5C]" />
          </div>
          <h2
            className="section-title text-[#191815] mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            THE ART OF <span className="italic font-normal text-[#A58A5C]">THE COMMISSION</span>
          </h2>
          <p className="text-[#6B6760] font-sans text-xs sm:text-sm md:text-base font-light leading-relaxed">
            How we translate your most intimate milestones into timeless, museum-grade visual heirlooms.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-[#F5F2EB] p-8 sm:p-10 border border-[#191815]/10 shadow-sm flex flex-col justify-between transition-all duration-500 hover:shadow-xl hover:border-[#A58A5C]/60 hover:-translate-y-1.5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span
                      className="font-serif text-3xl sm:text-4xl text-[#A58A5C] font-light"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#EAE5DC] flex items-center justify-center text-[#191815] group-hover:bg-[#A58A5C] group-hover:text-white transition-colors duration-300">
                      <Icon size={18} />
                    </div>
                  </div>

                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#A58A5C] font-sans font-medium mb-1.5">
                    {step.subtitle}
                  </p>
                  <h3
                    className="font-serif text-xl sm:text-2xl text-[#191815] font-light mb-4"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#6B6760] font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deliverables Showcase Box */}
        <div className="bg-[#121212] text-white p-8 sm:p-12 md:p-16 border border-white/10 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-8 mb-10 border-b border-white/10 gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium block mb-2">
                What You Take Home
              </span>
              <h3
                className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-white"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Heirlooms Crafted to Outlive Generations.
              </h3>
            </div>
            <Link href="/contact" className="btn-gold self-start lg:self-center">
              <span>Reserve Your Wedding Date</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERABLES.map((item, idx) => (
              <div key={idx} className="p-4 border-l border-[#A58A5C]/40">
                <h4
                  className="font-serif text-lg sm:text-xl text-white font-light mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {item.title}
                </h4>
                <p className="font-sans text-xs text-white/60 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
