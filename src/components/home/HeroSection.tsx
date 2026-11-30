"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Film, Camera, ChevronRight, ChevronLeft } from "lucide-react";
import { ASSETS } from "@/lib/assets";

const SLIDES = [
  {
    id: "01",
    image: ASSETS.heroBw,
    tag: "The Art of Preserving Emotions",
    titleLine1: "We Don't Just Capture Weddings.",
    titleLine2: "We Preserve Feelings.",
    subtitle:
      "Crafting timeless, cinematic stories through the intimate art of editorial photography and film. Based in Ahmedabad, serving lovers worldwide.",
    link: "/stories",
    linkText: "Explore Our Stories",
  },
  {
    id: "02",
    image: "/photos/theweddingaffair.co_1784954745_3948807985050962843_46902967535.jpg",
    tag: "Fine-Art Destination Weddings",
    titleLine1: "Every Love Story",
    titleLine2: "Deserves To Be Timeless.",
    subtitle:
      "From candlelit palace courtyards in Rajasthan to whispered vows across the globe, we immortalize every sacred ritual and quiet glance.",
    link: "/photography",
    linkText: "View Gallery",
  },
  {
    id: "03",
    image: "/photos/theweddingaffair.co_1784954745_3948807974380661192_46902967535.jpg",
    tag: "Heritage & Bridal Poetry",
    titleLine1: "Turning Moments Into Memories,",
    titleLine2: "And Memories Into Art.",
    subtitle:
      "Unrehearsed laughter, heirloom bridal silhouettes, and quiet tears of devotion captured with classic, non-intrusive elegance.",
    link: "/about",
    linkText: "Our Philosophy",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mediaMode, setMediaMode] = useState<"photo" | "video">("photo");
  const [isPaused, setIsPaused] = useState(false);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  // Auto-advance slides every 6.5 seconds when in photo mode and not hovered
  useEffect(() => {
    if (mediaMode === "video" || isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [mediaMode, isPaused]);

  // When switching to video mode, start playback
  useEffect(() => {
    if (mediaMode === "video" && bgVideoRef.current) {
      bgVideoRef.current.play().catch(() => {});
    }
  }, [mediaMode]);

  const scrollToContent = () => {
    const el = document.getElementById("intro-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const active = SLIDES[currentSlide];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-screen min-h-[680px] max-h-[1120px] bg-[#121212] overflow-hidden flex items-end"
    >
      {/* ========================================================
          1. BACKGROUND MEDIA LAYER (Multi-Slide Images or Video)
         ======================================================== */}
      {mediaMode === "photo" ? (
        <div className="absolute inset-0 z-0">
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                idx === currentSlide ? "opacity-100 z-1" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={`The Wedding Affairs - ${slide.titleLine1}`}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center filter grayscale contrast-[1.1] brightness-[0.92] transition-transform duration-[7000ms] ease-out scale-100 hover:scale-103"
                quality={92}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="absolute inset-0 z-0 bg-black">
          <video
            ref={bgVideoRef}
            src="/videos/theweddingaffair.co_1786528136_3962006119139154639_46902967535.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.85]"
          />
        </div>
      )}

      {/* Cinematic Vignette & Gradient Overlays */}
      <div className="absolute inset-0 z-2 bg-gradient-to-t from-black/90 via-black/35 to-black/40 pointer-events-none" />

      {/* ========================================================
          2. TOP BAR BADGE: Studio Status & Worldwide Coordinates
         ======================================================== */}
      <div className="absolute top-28 sm:top-32 right-6 md:right-12 z-20 hidden sm:flex flex-col items-end text-right">
        <div className="flex items-center gap-2 px-3 py-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A58A5C] animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/90 font-sans font-medium">
            Ahmedabad · Commissions 2026–2027
          </span>
        </div>
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-sans mt-1">
          23°01&apos;N 72°35&apos;E · Worldwide Available
        </span>
      </div>

      {/* ========================================================
          3. MEDIA MODE SWITCHER: [ PHOTO ] / [ VIDEO REEL ]
         ======================================================== */}
      <div className="absolute top-28 sm:top-32 left-6 md:left-12 z-20 flex items-center bg-black/50 backdrop-blur-md border border-white/15 p-1 rounded-sm">
        <button
          onClick={() => setMediaMode("photo")}
          className={`flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-300 cursor-pointer ${
            mediaMode === "photo"
              ? "bg-[#A58A5C] text-white font-medium shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Camera size={12} />
          <span>Photo</span>
        </button>
        <button
          onClick={() => setMediaMode("video")}
          className={`flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-300 cursor-pointer ${
            mediaMode === "video"
              ? "bg-[#A58A5C] text-white font-medium shadow-sm"
              : "text-white/70 hover:text-white"
          }`}
        >
          <Film size={12} />
          <span>Cinema Reel</span>
        </button>
      </div>

      {/* ========================================================
          4. MAIN HERO EDITORIAL CONTENT
         ======================================================== */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            {/* Eyebrow Label with Gold Accent */}
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <span className="w-8 h-[1px] bg-[#A58A5C]" />
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium">
                {active.tag}
              </p>
            </div>

            {/* Headline (Editorial Cormorant Serif with clamp) */}
            <h1
              className="hero-title text-white mb-6 drop-shadow-lg"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {active.titleLine1}
              <br />
              <span className="italic font-normal text-white/95">
                {active.titleLine2}
              </span>
            </h1>

            {/* Supporting Statement */}
            <p className="text-white/85 font-sans font-light text-sm sm:text-base md:text-lg max-w-xl leading-relaxed mb-8 md:mb-10 tracking-wide">
              {active.subtitle}
            </p>

            {/* Actions & Slide Navigation */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <Link href={active.link} className="btn-gold">
                {active.linkText}
              </Link>
              <Link href="/contact" className="btn-outline-white">
                Book Your Date
              </Link>

              {/* Slide Pagination Indicators */}
              {mediaMode === "photo" && (
                <div className="hidden md:flex items-center gap-3 ml-6 pl-6 border-l border-white/20">
                  {SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => setCurrentSlide(idx)}
                      className={`flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
                        idx === currentSlide ? "text-[#A58A5C]" : "text-white/40 hover:text-white"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    >
                      <span className="text-[11px] font-sans tracking-widest">
                        {slide.id}
                      </span>
                      <span
                        className={`h-[2px] transition-all duration-500 ${
                          idx === currentSlide ? "w-8 bg-[#A58A5C]" : "w-3 bg-white/20"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ========================================================
          5. SLIDE CONTROLS (Arrows on bottom right)
         ======================================================== */}
      {mediaMode === "photo" && (
        <div className="absolute bottom-8 right-28 z-20 hidden md:flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="w-10 h-10 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
            className="w-10 h-10 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Subtle Scroll Down Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 right-8 md:right-12 z-20 hidden sm:flex items-center gap-3 text-white/70 hover:text-white transition-colors duration-300 group cursor-pointer"
        aria-label="Scroll down to content"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-sans">
          Scroll
        </span>
        <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
          <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
        </div>
      </button>
    </section>
  );
}
