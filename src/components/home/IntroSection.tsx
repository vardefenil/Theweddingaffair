"use client";

import Image from "next/image";
import Link from "next/link";
import { ASSETS } from "@/lib/assets";

export function IntroSection() {
  return (
    <section id="intro-section" className="w-full bg-[#F5F2EB] py-20 md:py-32 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Editorial Big Heading (Matching House On The Clouds Screenshot 7) */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-semibold mb-3">
            The Philosophy
          </p>
          <h2
            className="section-title text-[#191815]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            A MODERN APPROACH
            <br />
            <span className="font-display italic text-[#A58A5C] lowercase text-3xl sm:text-4xl md:text-5xl tracking-normal mr-2">
              to an
            </span>
            <span>AGE OLD TRADITION</span>
          </h2>
        </div>

        {/* 3-Column Editorial Grid (Matching Screenshot 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left Column: Vertical Bridal Portrait (4:5 Ratio, Capped Max Height) */}
          <div className="lg:col-span-4">
            <div className="relative w-full aspect-[4/5] max-h-[580px] overflow-hidden bg-[#EAE5DC] shadow-md group border border-[#191815]/5">
              <Image
                src={ASSETS.introBridePortrait}
                alt="Editorial Bridal Portrait - The Wedding Affairs"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center filter grayscale contrast-[1.08] transition-transform duration-700 group-hover:scale-105"
                quality={90}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/90 font-sans">
                  The Bridal Collection
                </span>
              </div>
            </div>
          </div>

          {/* Center Column: Editorial Narrative & Statement */}
          <div className="lg:col-span-4 flex flex-col justify-center px-0 lg:px-4 text-center lg:text-left">
            <div className="w-12 h-[1px] bg-[#A58A5C] mx-auto lg:mx-0 mb-6" />
            <p className="text-xs uppercase tracking-[0.25em] text-[#A58A5C] font-sans mb-4 font-medium">
              Fine Art Storytelling
            </p>
            <p className="font-sans text-[#191815] text-sm md:text-base leading-relaxed mb-6 font-light">
              Considered to be the epitome of Modern Wedding Photography and Filmmaking,
              <strong> The Wedding Affairs</strong> has transformed the luxury Indian wedding
              landscape on a regular basis. For years, our studio has been creating
              photographs and cinematic films which are timeless and etched in the memories
              of couples forever.
            </p>
            <p className="font-sans text-[#6B6760] text-sm leading-relaxed mb-8 font-light">
              Awarded as one of the premier luxury wedding teams in Gujarat, our bespoke
              documentary approach captures both the grandeur of ancient rituals and the
              whispered, tender intimacy between two people in love.
            </p>

            <blockquote className="border-l-2 border-[#A58A5C] pl-4 my-4 italic text-[#191815] font-serif text-lg text-left">
              &ldquo;Turning moments into memories, and memories into timeless art.&rdquo;
            </blockquote>

            <div className="mt-6 flex justify-center lg:justify-start">
              <Link href="/about" className="btn-outline-dark">
                Learn Our Approach
              </Link>
            </div>
          </div>

          {/* Right Column: Epic Scenic Wedding Landscape */}
          <div className="lg:col-span-4">
            <div className="relative w-full aspect-[4/5] max-h-[580px] overflow-hidden bg-[#EAE5DC] shadow-md group border border-[#191815]/5">
              <Image
                src={ASSETS.introLandscape}
                alt="Destination Wedding Celebration - The Wedding Affairs"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                quality={90}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 right-4 text-right">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/90 font-sans">
                  Destination Weddings
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Publications / Featured Strip (Matching House On The Clouds Screenshot 7) */}
        <div className="mt-16 md:mt-24 pt-10 border-t border-[#191815]/10">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#6B6760] text-center mb-8 font-sans font-medium">
            As Featured & Celebrated In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75">
            {ASSETS.press.map((publication) => (
              <span
                key={publication}
                className="font-serif tracking-[0.25em] text-lg sm:text-2xl font-light text-[#191815] hover:text-[#A58A5C] transition-colors"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {publication}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
