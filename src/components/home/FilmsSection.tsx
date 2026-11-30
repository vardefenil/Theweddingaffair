"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play, X, Volume2, VolumeX } from "lucide-react";
import { ASSETS } from "@/lib/assets";

interface FilmItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  videoSrc: string;
  poster: string;
  category: string;
  description: string;
}

function FilmCard({
  film,
  index,
  onOpen,
  isWide = false,
}: {
  film: FilmItem;
  index: number;
  onOpen: (index: number) => void;
  isWide?: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (previewVideoRef.current) {
      previewVideoRef.current.currentTime = 0;
      previewVideoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (previewVideoRef.current) {
      previewVideoRef.current.pause();
    }
  };

  return (
    <div
      onClick={() => onOpen(index)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative w-full ${
        isWide ? "md:col-span-2 aspect-[16/10] md:aspect-[21/9] max-h-[540px]" : "aspect-[16/10] max-h-[520px]"
      } overflow-hidden bg-black cursor-pointer border border-white/10 shadow-2xl transition-all duration-700 hover:border-[#A58A5C]/80`}
    >
      {/* 1. Static Poster Image */}
      <Image
        src={film.poster}
        alt={film.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className={`object-cover object-center filter brightness-[0.78] contrast-[1.08] transition-all duration-1000 group-hover:scale-105 ${
          isHovered ? "opacity-0" : "opacity-100"
        }`}
        quality={90}
      />

      {/* 2. Hover-to-Play Video Preview (Silent, Looping Cinema Snippet) */}
      <video
        ref={previewVideoRef}
        src={film.videoSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          isHovered ? "opacity-100 scale-102" : "opacity-0 scale-100 pointer-events-none"
        }`}
      />

      {/* Dark Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30 transition-opacity duration-500 group-hover:from-black/95 group-hover:via-black/20" />

      {/* Live Preview Indicator */}
      <div
        className={`absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 bg-black/60 backdrop-blur-md border border-[#A58A5C]/40 transition-all duration-500 ${
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#A58A5C] animate-pulse" />
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#A58A5C] font-sans font-medium">
          Cinema Preview
        </span>
      </div>

      {/* Category Tag (Top Left) */}
      <div className="absolute top-4 left-4 z-20">
        <span className="text-[9px] uppercase tracking-[0.25em] text-white/70 font-sans px-2.5 py-1 bg-black/40 backdrop-blur-sm border border-white/10">
          {film.category}
        </span>
      </div>

      {/* Center Play Button with Magnetic Glow */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/60 bg-black/40 backdrop-blur-md flex items-center justify-center transition-all duration-500 group-hover:scale-115 group-hover:bg-[#A58A5C] group-hover:border-[#A58A5C] shadow-2xl">
          <Play
            size={24}
            fill="white"
            className="text-white ml-1 transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </div>

      {/* Overlaid Film Title & Details */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end z-20">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-6 h-[1px] bg-[#A58A5C]" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#A58A5C] font-sans font-medium">
            Featured Wedding Film
          </p>
        </div>

        <h3
          className="font-serif text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.06em] uppercase drop-shadow-md transition-transform duration-500 group-hover:-translate-y-1"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {film.title}
        </h3>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/15">
          <span className="text-white/85 text-xs font-sans tracking-widest uppercase">
            {film.subtitle}
          </span>
          <span className="text-[11px] font-sans text-white/60 tracking-wider">
            {film.duration} · 4K Cinema
          </span>
        </div>
      </div>
    </div>
  );
}

export function FilmsSection() {
  const [activeFilmIndex, setActiveFilmIndex] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const films = ASSETS.films;

  const openVideo = (index: number) => {
    setActiveFilmIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setActiveFilmIndex(null);
    document.body.style.overflow = "";
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="w-full bg-[#121212] py-20 md:py-32 text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#A58A5C]" />
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium">
                Cinematic Heritage
              </p>
            </div>
            <h2
              className="section-title text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              STORIES <span className="italic font-normal text-[#A58A5C]">IN MOTION</span>
            </h2>
          </div>
          <p className="text-white/75 font-sans text-xs md:text-sm max-w-md font-light leading-relaxed">
            Our wedding films are shot and graded like international cinema. We weave
            candid laughter, ancient rituals, and original audio into visual poetry. Hover to preview.
          </p>
        </div>

        {/* Cinematic Video Cards Grid with Hover Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {films.map((film, index) => (
            <FilmCard
              key={film.id}
              film={film}
              index={index}
              onOpen={openVideo}
              isWide={films.length % 2 === 1 && index === films.length - 1}
            />
          ))}
        </div>
      </div>

      {/* High-Fidelity Cinema Modal Player */}
      {activeFilmIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={closeVideo}
        >
          {/* Modal Header Controls */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-50">
            <div>
              <p
                className="font-serif text-xl sm:text-2xl md:text-3xl font-light tracking-wider"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {films[activeFilmIndex].title}
              </p>
              <p className="text-[11px] text-[#A58A5C] uppercase tracking-[0.25em] font-sans mt-0.5">
                {films[activeFilmIndex].subtitle} · {films[activeFilmIndex].category}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className="w-11 h-11 rounded-full border border-white/30 bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
                aria-label="Toggle Audio"
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <button
                onClick={closeVideo}
                className="w-11 h-11 rounded-full border border-white/30 bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
                aria-label="Close Film"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Video Player Container */}
          <div
            className="relative w-full max-w-5xl aspect-video bg-black shadow-2xl rounded-sm overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={videoRef}
              src={films[activeFilmIndex].videoSrc}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
