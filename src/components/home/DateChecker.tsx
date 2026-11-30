"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

const CELEBRATIONS = [
  "Royal Indian Wedding",
  "Destination Wedding",
  "Baby Shower & Maternity",
  "Intimate Ceremony",
  "Pre-Wedding Cinema",
];

const DESTINATIONS = [
  "Ahmedabad & Gujarat",
  "Udaipur & Rajasthan",
  "Goa & Coastal India",
  "Mumbai & Delhi",
  "Worldwide / International",
];

const MONTHS = [
  "January 2026",
  "February 2026",
  "March 2026",
  "April 2026",
  "May 2026",
  "October 2026",
  "November 2026",
  "December 2026",
  "Early 2027",
];

export function DateChecker() {
  const [celebration, setCelebration] = useState(CELEBRATIONS[0]);
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [month, setMonth] = useState(MONTHS[6]); // Nov 2026
  const [checked, setChecked] = useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setChecked(true);
  };

  return (
    <section className="w-full bg-[#EAE5DC] py-20 md:py-28 border-b border-[#191815]/10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="bg-[#F5F2EB] p-8 sm:p-12 md:p-16 border border-[#191815]/10 shadow-xl relative overflow-hidden">
          {/* Subtle watermark */}
          <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none select-none">
            <span
              className="font-serif text-[180px] text-[#191815]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              TWA
            </span>
          </div>

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="w-6 h-[1px] bg-[#A58A5C]" />
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium">
                Live Studio Concierge
              </p>
              <span className="w-6 h-[1px] bg-[#A58A5C]" />
            </div>
            <h3
              className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#191815] font-light mb-3"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Check Date <span className="italic font-normal text-[#A58A5C]">Availability</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#6B6760] font-light">
              We accept a limited number of bespoke commissions each season to ensure absolute artistry.
            </p>
          </div>

          {/* Interactive Form */}
          <form onSubmit={handleCheck} className="space-y-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {/* Event Type */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#191815] font-sans font-medium mb-2">
                  Celebration Type
                </label>
                <select
                  value={celebration}
                  onChange={(e) => {
                    setCelebration(e.target.value);
                    setChecked(false);
                  }}
                  className="w-full bg-white border border-[#191815]/15 px-4 py-3 text-xs sm:text-sm font-sans text-[#191815] focus:outline-none focus:border-[#A58A5C] transition-colors"
                >
                  {CELEBRATIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#191815] font-sans font-medium mb-2">
                  Destination
                </label>
                <select
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    setChecked(false);
                  }}
                  className="w-full bg-white border border-[#191815]/15 px-4 py-3 text-xs sm:text-sm font-sans text-[#191815] focus:outline-none focus:border-[#A58A5C] transition-colors"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Month */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-[#191815] font-sans font-medium mb-2">
                  Target Season / Month
                </label>
                <select
                  value={month}
                  onChange={(e) => {
                    setMonth(e.target.value);
                    setChecked(false);
                  }}
                  className="w-full bg-white border border-[#191815]/15 px-4 py-3 text-xs sm:text-sm font-sans text-[#191815] focus:outline-none focus:border-[#A58A5C] transition-colors"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Check Button */}
            <div className="text-center pt-2">
              <button type="submit" className="btn-gold cursor-pointer">
                <span>Check Studio Availability</span>
                <Sparkles size={14} />
              </button>
            </div>
          </form>

          {/* Availability Result Display */}
          {checked && (
            <div className="mt-8 pt-8 border-t border-[#191815]/10 max-w-2xl mx-auto text-center animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-sans font-medium rounded-full mb-3">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span>Commissions Currently Open</span>
              </div>
              <h4
                className="font-serif text-xl sm:text-2xl text-[#191815] font-light mb-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                We are available for your {celebration} in {destination} ({month})!
              </h4>
              <p className="font-sans text-xs text-[#6B6760] font-light mb-6">
                Only 2 commission slots remain for this period to preserve individual storytelling quality.
              </p>
              <Link
                href={`/contact?type=${encodeURIComponent(celebration)}&dest=${encodeURIComponent(destination)}`}
                className="btn-outline-dark"
              >
                <span>Reserve Your Consultation</span>
                <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
