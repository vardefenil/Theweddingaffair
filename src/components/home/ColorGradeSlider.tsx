"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { SlidersHorizontal, Sparkles } from "lucide-react";
import { ASSETS } from "@/lib/assets";

export function ColorGradeSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <section className="w-full bg-[#121212] py-24 md:py-36 text-white border-b border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#A58A5C]" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium">
                Master Craftsmanship
              </p>
            </div>
            <h2
              className="section-title text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              THE ART OF <span className="italic font-normal text-[#A58A5C]">COLOR &amp; LIGHT</span>
            </h2>
          </div>
          <p className="text-white/70 font-sans text-xs md:text-sm max-w-md font-light leading-relaxed">
            Every frame undergoes bespoke color science — balancing delicate Indian skin tones, rich silk brocades, and natural golden hour glow. Slide to see the transformation.
          </p>
        </div>

        {/* Interactive Split Slider Container */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
          className="relative w-full aspect-[16/10] sm:aspect-[21/10] max-h-[640px] overflow-hidden bg-black select-none cursor-ew-resize border border-white/10 shadow-2xl group"
        >
          {/* 1. Underlying Master Graded Image (Right Side - Full Color / Graded) */}
          <div className="absolute inset-0">
            <Image
              src={ASSETS.heroOriginal}
              alt="The Wedding Affairs Signature Master Grade"
              fill
              sizes="100vw"
              className="object-cover object-center filter saturate-[1.12] contrast-[1.08] brightness-[0.98]"
              quality={95}
              priority
            />
            {/* Label Right */}
            <div className="absolute top-6 right-6 z-10 px-3.5 py-1.5 bg-black/70 backdrop-blur-md border border-[#A58A5C]/40 text-white flex items-center gap-2">
              <Sparkles size={13} className="text-[#A58A5C]" />
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-medium text-[#A58A5C]">
                TWA Master Grade
              </span>
            </div>
          </div>

          {/* 2. Overlying Raw Capture Image (Left Side - Clipped with clip-path) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
            }}
          >
            <Image
              src={ASSETS.heroOriginal}
              alt="Raw Camera Sensor Capture"
              fill
              sizes="100vw"
              className="object-cover object-center filter saturate-[0.5] contrast-[0.9] brightness-[0.9] grayscale-[0.3]"
              quality={95}
            />
            {/* Label Left */}
            <div className="absolute top-6 left-6 z-10 px-3.5 py-1.5 bg-black/70 backdrop-blur-md border border-white/20 text-white/80">
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-medium">
                Flat Raw Sensor
              </span>
            </div>
          </div>

          {/* 3. Divider Line & Drag Handle */}
          <div
            className="absolute top-0 bottom-0 z-30 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Fine Vertical Gold Line */}
            <div className="w-[2px] h-full bg-[#A58A5C] shadow-[0_0_15px_rgba(165,138,92,0.8)] relative -left-[1px]">
              {/* Handle Center Knob */}
              <div className="absolute top-1/2 -translate-y-1/2 -left-[18px] w-9 h-9 rounded-full bg-[#191815] border border-[#A58A5C] flex items-center justify-center text-white shadow-2xl backdrop-blur-md">
                <SlidersHorizontal size={14} className="text-[#A58A5C]" />
              </div>
            </div>
          </div>

          {/* Subtle Instruction Hint Bottom Center */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-4 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-full">
            <span className="text-[9px] uppercase tracking-[0.25em] text-white/70 font-sans">
              ← Drag to Compare Craftsmanship →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
