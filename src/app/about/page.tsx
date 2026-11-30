"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Camera, Film, Globe } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { CtaSection } from "@/components/home/CtaSection";
import { ASSETS } from "@/lib/assets";

const VALUES = [
  {
    icon: <Heart size={20} className="text-[#A58A5C]" />,
    title: "Empathy First",
    desc: "We prioritize being calm, friendly, and non-intrusive. The most memorable photographs happen when you forget the camera exists.",
  },
  {
    icon: <Camera size={20} className="text-[#A58A5C]" />,
    title: "Fine Art Craft",
    desc: "Every frame is composed with intentionality, balanced color palettes, and delicate attention to traditional Indian attire and rituals.",
  },
  {
    icon: <Film size={20} className="text-[#A58A5C]" />,
    title: "Cinematic Heritage",
    desc: "Our films are edited with pacing, original audio, and cinematic sound design to produce heirlooms you'll watch every anniversary.",
  },
  {
    icon: <Globe size={20} className="text-[#A58A5C]" />,
    title: "Based in Ahmedabad, Worldwide",
    desc: "From local heritage pols in Gujarat to grand palaces in Rajasthan and European coastlines, our bags are always packed for love.",
  },
];

export default function AboutPage() {
  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          <PageHero
            label="Our Story"
            title="The Art of Preserving Emotions"
            subtitle="A passionate collective of artists, cinematographers, and storytellers based in Ahmedabad."
            backgroundImage={ASSETS.heroBw}
          />

          {/* Narrative Section */}
          <section className="py-20 md:py-32 max-w-[1440px] mx-auto px-6 md:px-12 border-b border-[#191815]/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
              <div className="lg:col-span-6">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium block mb-4">
                  Who We Are
                </span>
                <h2
                  className="font-serif text-[#191815] font-light text-3xl sm:text-5xl md:text-6xl leading-tight mb-8"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Turning Moments Into Memories,
                  <br />
                  <span className="italic font-normal text-[#A58A5C]">
                    And Memories Into Art.
                  </span>
                </h2>
                <div className="space-y-6 font-sans text-sm md:text-base text-[#6B6760] font-light leading-relaxed">
                  <p>
                    Founded in Ahmedabad, <strong>The Wedding Affairs</strong> was established
                    with a singular creative vision: to elevate wedding photography and filmmaking
                    from conventional documentation into high-fashion, emotionally resonant fine art.
                  </p>
                  <p>
                    Over the past five years, we have had the honor of documenting more than 200
                    weddings across India, Italy, Thailand, and the UAE. We believe that true luxury
                    is never about ostentation—it is found in the quiet, unrehearsed glances, the
                    tearful blessings of elders, and the unfiltered joy of two souls promising their
                    lifetimes to one another.
                  </p>
                  <p>
                    Our team brings together award-winning cinematographers, seasoned colorists,
                    and documentary photojournalists who share an unyielding dedication to excellence.
                  </p>
                </div>

                <div className="mt-10">
                  <Link href="/contact" className="btn-gold">
                    Inquire For Your Wedding
                    <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative w-full aspect-[4/5] max-h-[580px] overflow-hidden bg-[#EAE5DC] shadow-xl border border-[#191815]/5">
                  <Image
                    src={ASSETS.introBridePortrait}
                    alt="The Wedding Affairs - Behind the Art"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center filter grayscale contrast-[1.08]"
                    quality={95}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Core Values */}
          <section className="py-20 md:py-32 max-w-[1440px] mx-auto px-6 md:px-12 border-b border-[#191815]/10">
            <div className="text-center max-w-xl mx-auto mb-16 md:mb-20">
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium block mb-3">
                Our Principles
              </span>
              <h2
                className="section-title text-[#191815]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                What Guides Our Lens
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {VALUES.map((val) => (
                <div
                  key={val.title}
                  className="bg-[#EAE5DC] p-8 border border-[#191815]/5 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F5F2EB] flex items-center justify-center mb-6">
                    {val.icon}
                  </div>
                  <h3
                    className="font-serif text-2xl font-normal text-[#191815] mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {val.title}
                  </h3>
                  <p className="font-sans text-xs text-[#6B6760] font-light leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <CtaSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
