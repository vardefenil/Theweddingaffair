"use client";

import { Quote } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    quote:
      "Before we became parents, we wanted to capture the quiet love between us. The Wedding Affairs documented our baby shower with so much sensitivity and warmth. These memories and the film will be cherished by our child forever.",
    names: "Khushi & Dhruvin Trivedi",
    location: "Ahmedabad, Gujarat",
    tag: "Baby Shower & Maternity",
  },
  {
    id: 2,
    quote:
      "We flew home from Australia for a surprise proposal, and The Wedding Affairs turned it into a cinematic story we will replay forever. Every spoken word, every tear, every quiet smile felt completely natural.",
    names: "Ashik & Sanjana",
    location: "Australia · Ahmedabad",
    tag: "Cinematic Proposal",
  },
  {
    id: 3,
    quote:
      "From our very first conversation, the team was calm, discreet, and deeply intuitive. On our wedding day in Ahmedabad, they felt like family while producing photographs and films that feel timeless.",
    names: "Aayushi & Aryan",
    location: "Ahmedabad, Gujarat",
    tag: "Heritage Wedding",
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full bg-[#EAE5DC] py-24 md:py-36 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium mb-3">
            Words of Gratitude
          </p>
          <h2
            className="font-serif text-[#191815] font-light text-4xl sm:text-5xl md:text-6xl tracking-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Words That <span className="italic font-normal text-[#A58A5C]">Stay With Us.</span>
          </h2>
          <div className="w-10 h-[1px] bg-[#A58A5C] mx-auto mt-4" />
        </div>

        {/* 3 Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-[#F5F2EB] p-8 sm:p-10 border border-[#191815]/5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote size={28} className="text-[#A58A5C]/50 mb-6" />
                <p
                  className="font-serif text-lg sm:text-xl text-[#191815] font-light leading-relaxed mb-8 italic"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="border-t border-[#191815]/10 pt-4">
                <p className="font-sans text-xs tracking-[0.2em] uppercase font-semibold text-[#191815]">
                  {review.names}
                </p>
                <p className="font-sans text-[11px] text-[#A58A5C] uppercase tracking-wider font-medium mt-0.5">
                  {review.tag} · {review.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
