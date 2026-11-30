"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ASSETS } from "@/lib/assets";

export function CtaSection() {
  return (
    <section className="relative w-full py-24 md:py-36 max-h-[700px] bg-[#121212] text-white overflow-hidden flex items-center justify-center">
      {/* Background with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={ASSETS.featureBanner}
          alt="The Wedding Affairs - Book Your Wedding"
          fill
          sizes="100vw"
          className="object-cover object-center filter grayscale brightness-[0.35] contrast-[1.15]"
          quality={85}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium block mb-4">
          Reserve Your Date
        </span>
        <h2
          className="hero-title text-white mb-6 leading-[1.1]"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Let&apos;s Create Something{" "}
          <span className="italic font-normal text-[#A58A5C]">Timeless.</span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-lg mx-auto mb-10">
          We accept a strictly limited number of luxury weddings each year to ensure
          every love story receives our uncompromised creative dedication.
        </p>
        <div>
          <Link href="/contact" className="btn-gold">
            Start A Conversation
            <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
