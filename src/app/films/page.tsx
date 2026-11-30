"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { FilmsSection } from "@/components/home/FilmsSection";
import { CtaSection } from "@/components/home/CtaSection";
import { ASSETS } from "@/lib/assets";

export default function FilmsPage() {
  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper bg-[#121212]">
        <Navbar />
        <main className="w-full bg-[#121212]">
          <PageHero
            label="Cinematic Films"
            title="Your Love Story, In Motion"
            subtitle="Bespoke wedding films created with international cinema standards and deep emotional artistry."
            backgroundImage={ASSETS.featureBanner}
            dark
          />
          <FilmsSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
