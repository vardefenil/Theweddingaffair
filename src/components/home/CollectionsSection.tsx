"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const COLLECTIONS = [
  {
    tier: "Collection I",
    name: "Intimate & Milestones",
    subtitle: "Baby Showers, Proposals & Pre-Weddings",
    investment: "Starting ₹75,000",
    featured: false,
    description:
      "Designed for meaningful single-day chapters — surprise proposals, maternity celebrations, and bespoke couple portraits.",
    deliverables: [
      "Lead Photographer & Cinema Director",
      "60-Second Editorial Social Reel",
      "150+ Master-Graded Fine-Art Stills",
      "Private Archival Cloud Vault",
    ],
    queryType: "Pre-Wedding / Destination Shoot",
  },
  {
    tier: "Collection II",
    name: "The Heritage Wedding",
    subtitle: "Complete Multi-Day Photography & 4K Film",
    investment: "Starting ₹2,50,000",
    featured: true,
    description:
      "Our signature 2–3 day documentary experience covering Haldi, Sangeet, Wedding, and Reception with unobtrusive elegance.",
    deliverables: [
      "Full Candid & Editorial Photo + Cinema Team",
      "48-Hour Vertical Teaser Reel After Pheras",
      "4K Director's Cut Wedding Film (10–15 mins)",
      "Handcrafted Italian Leather Heirloom Album",
    ],
    queryType: "Complete Wedding (Photography & Film)",
  },
  {
    tier: "Collection III",
    name: "The Destination Commission",
    subtitle: "Palaces & Worldwide Celebrations",
    investment: "Bespoke Quote",
    featured: false,
    description:
      "An all-inclusive luxury studio crew traveling anywhere across India, Australia, Europe, or Thailand for grand celebrations.",
    deliverables: [
      "Senior Creative Directors & Drone Cinematography",
      "Same-Day / Next-Day Event Edit Screenings",
      "Dual Archival Leather Albums for Both Families",
      "Dedicated Concierge & Pre-Event Venue Scouting",
    ],
    queryType: "Palace / Destination Wedding",
  },
];

export function CollectionsSection() {
  return (
    <section className="w-full bg-[#F5F2EB] py-20 md:py-32 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#A58A5C]" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium">
                Collections &amp; Investment
              </p>
              <span className="w-8 h-[1px] bg-[#A58A5C]" />
            </div>
            <h2
              className="section-title text-[#191815] mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Bespoke <span className="italic font-normal text-[#A58A5C]">Commissions</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#6B6760] font-light leading-relaxed">
              Every celebration is unique. Below is an overview of our signature commissions — each tailored around your rituals, timeline, and vision.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {COLLECTIONS.map((col, idx) => (
            <Reveal key={col.name} delay={idx * 0.1} className="flex">
              <div
                className={`w-full flex flex-col justify-between p-8 sm:p-10 border transition-all duration-500 ${
                  col.featured
                    ? "bg-[#121212] text-white border-[#A58A5C] shadow-2xl"
                    : "bg-[#EAE5DC]/60 text-[#191815] border-[#191815]/10 shadow-sm hover:border-[#A58A5C]/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#A58A5C] font-sans font-medium">
                      {col.tier}
                    </span>
                    {col.featured && (
                      <span className="text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 bg-[#A58A5C] text-white font-sans">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h3
                    className="font-serif text-2xl sm:text-3xl font-light mb-1"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {col.name}
                  </h3>
                  <p
                    className={`text-[11px] uppercase tracking-[0.2em] font-sans mb-6 ${
                      col.featured ? "text-white/60" : "text-[#6B6760]"
                    }`}
                  >
                    {col.subtitle}
                  </p>

                  <div
                    className={`pb-6 mb-6 border-b ${
                      col.featured ? "border-white/15" : "border-[#191815]/10"
                    }`}
                  >
                    <p
                      className="font-serif text-2xl sm:text-3xl text-[#A58A5C] font-light"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {col.investment}
                    </p>
                  </div>

                  <p
                    className={`font-sans text-xs sm:text-sm font-light leading-relaxed mb-6 ${
                      col.featured ? "text-white/80" : "text-[#6B6760]"
                    }`}
                  >
                    {col.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {col.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs font-sans font-light">
                        <Check size={14} className="text-[#A58A5C] shrink-0 mt-0.5" />
                        <span className={col.featured ? "text-white/90" : "text-[#191815]"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?type=${encodeURIComponent(col.queryType)}&collection=${encodeURIComponent(col.name)}`}
                  className={col.featured ? "btn-gold w-full justify-center" : "btn-outline-dark w-full justify-center"}
                >
                  <span>Request Commission Quote</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
