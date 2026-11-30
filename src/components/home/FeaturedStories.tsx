"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ASSETS } from "@/lib/assets";

export function FeaturedStories() {
  return (
    <section className="w-full bg-[#EAE5DC] py-20 md:py-32 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Editorial Feature Banner (Matching House On The Clouds Screenshot 9) */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[440px] max-h-[640px] bg-[#121212] overflow-hidden shadow-xl group border border-[#191815]/10">
          <Image
            src={ASSETS.featureBanner}
            alt="The Wedding Affairs - Editorial Feature Story"
            fill
            sizes="100vw"
            className="object-cover object-center filter brightness-[0.8] contrast-[1.08] transition-transform duration-1000 group-hover:scale-105"
            quality={95}
          />
          {/* Subtle Gradient Shadow */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />

          {/* Overlaid Editorial Text Block (Matching Screenshot 9) */}
          <div className="absolute inset-0 p-8 sm:p-12 md:p-16 flex flex-col justify-center max-w-2xl text-white">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium mb-3">
              Editorial Feature
            </span>
            <h3
              className="card-title text-white mb-4 drop-shadow-sm"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              The Architecture <br />
              <span className="italic font-normal text-[#A58A5C]">of Intimacy.</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-white/85 font-light leading-relaxed mb-8 max-w-lg">
              Our fine-art editorial offering documents weddings with classic,
              non-intrusive elegance. Bright and airy portraits, deep shadows, and
              unrehearsed laughter that take you back in time.
            </p>
            <div>
              <Link
                href="/contact"
                className="btn-gold"
              >
                Inquire For Your Date
                <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Curated Couple Story Feature: Khushi & Dhruvin Trivedi */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center bg-[#F5F2EB] p-8 sm:p-12 border border-[#191815]/10 shadow-sm">
          <div className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium mb-2 block">
              Featured Chapter · Ahmedabad
            </span>
            <h3
              className="font-serif text-[#191815] font-light text-3xl sm:text-4xl md:text-5xl mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Khushi &amp; Dhruvin <br />
              <span className="italic font-normal text-[#A58A5C]">Trivedi</span>
            </h3>
            <div className="w-10 h-[1px] bg-[#A58A5C] mb-4" />
            <p
              className="font-serif italic text-lg sm:text-xl text-[#191815] mb-4 leading-relaxed font-light"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              &ldquo;Before they become someone&apos;s parents, they are still two souls learning a new kind of love. Waiting for the smallest hands that will change their world forever.&rdquo;
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#6B6760] font-light leading-relaxed mb-6">
              An intimate maternity and baby shower visual story captured with warm, natural daylight and deep emotional authenticity in Ahmedabad.
            </p>
            <Link href="/stories/1" className="btn-outline-dark">
              <span>View Full Visual Story &amp; Film</span>
              <ArrowRight size={14} className="ml-1" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE5DC] shadow-sm group border border-[#191815]/5">
              <Image
                src="/photos/theweddingaffair.co_1784954745_3948807988750490048_46902967535.jpg"
                alt="Khushi & Dhruvin Trivedi - Baby Shower"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                quality={90}
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE5DC] shadow-sm group border border-[#191815]/5">
              <Image
                src="/photos/theweddingaffair.co_1784954745_3948807991417930924_46902967535.jpg"
                alt="Khushi & Dhruvin Trivedi - Celebration"
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                quality={90}
              />
            </div>
          </div>
        </div>

        {/* Brand Poem / Quote (Matching Screenshot 3 text in user's reference) */}
        <div className="mt-16 md:mt-24 max-w-3xl mx-auto text-center px-4">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans block mb-3 font-medium">
            A Note on Storytelling
          </span>
          <p
            className="font-serif text-xl sm:text-2xl md:text-3xl text-[#191815] font-light leading-relaxed italic mb-6"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            &ldquo;Some love stories never ask to be spoken. They simply deserve to be felt.
            Between quiet glances, trembling hands, and sacred promises — we document
            not just a wedding, but a memory that will live forever.&rdquo;
          </p>
          <div className="w-12 h-[1px] bg-[#A58A5C] mx-auto" />
        </div>
      </div>
    </section>
  );
}
