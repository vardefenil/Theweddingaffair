import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";

export default function NotFound() {
  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full min-h-[75vh] bg-[#F5F2EB] flex items-center justify-center px-6 py-32">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium block mb-4">
              Page Not Found · 404
            </span>
            <h1
              className="font-serif text-6xl sm:text-7xl md:text-8xl font-light text-[#191815] mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              A Missing <span className="italic font-normal text-[#A58A5C]">Chapter.</span>
            </h1>
            <div className="w-12 h-[1px] bg-[#A58A5C] mx-auto mb-6" />
            <p className="font-sans text-sm sm:text-base text-[#6B6760] font-light leading-relaxed mb-10 max-w-md mx-auto">
              The story or page you are looking for may have moved. Return to our studio showcase to explore our films, portraits, and visual essays.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/" className="btn-gold">
                <ArrowLeft size={14} />
                <span>Return Home</span>
              </Link>
              <Link href="/stories" className="btn-outline-dark">
                <span>Explore Stories</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
