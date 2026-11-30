"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { ASSETS } from "@/lib/assets";

type FilterMode = "all" | "bw" | "color";

export function GallerySection() {
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // 11 real photographs
  const allPhotos = ASSETS.mosaic;

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const nextPhoto = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % allPhotos.length);
    }
  }, [lightboxIndex, allPhotos.length]);

  const prevPhoto = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + allPhotos.length) % allPhotos.length);
    }
  }, [lightboxIndex, allPhotos.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, nextPhoto, prevPhoto]);

  return (
    <section className="w-full bg-[#F5F2EB] py-20 md:py-32 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Header Text & Editorial Filter Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#A58A5C]" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium">
                Portfolio Showcase
              </p>
            </div>
            <h2
              className="section-title text-[#191815]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Moments Preserved <span className="italic font-normal text-[#A58A5C]">in Light</span>
            </h2>
          </div>

          {/* Color vs B&W Grading Switcher */}
          <div className="flex items-center bg-[#EAE5DC] p-1 border border-[#191815]/10 self-start md:self-end">
            <button
              onClick={() => setFilterMode("all")}
              className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-300 cursor-pointer ${
                filterMode === "all"
                  ? "bg-[#191815] text-white shadow-sm"
                  : "text-[#6B6760] hover:text-[#191815]"
              }`}
            >
              All Works (11)
            </button>
            <button
              onClick={() => setFilterMode("bw")}
              className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-300 cursor-pointer ${
                filterMode === "bw"
                  ? "bg-[#191815] text-white shadow-sm"
                  : "text-[#6B6760] hover:text-[#191815]"
              }`}
            >
              Monochrome Art
            </button>
            <button
              onClick={() => setFilterMode("color")}
              className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-sans transition-all duration-300 cursor-pointer ${
                filterMode === "color"
                  ? "bg-[#191815] text-white shadow-sm"
                  : "text-[#6B6760] hover:text-[#191815]"
              }`}
            >
              Cinematic Color
            </button>
          </div>
        </div>

        {/* 4-Column Mosaic Grid (Matching House On The Clouds Screenshot 8) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 transition-opacity duration-500">
          {/* Row 1: Photos 0, 1, 2, 3 */}
          {allPhotos.slice(0, 4).map((photo, i) => {
            const isDimmed =
              (filterMode === "bw" && !photo.isBw) ||
              (filterMode === "color" && photo.isBw);

            return (
              <div
                key={photo.id}
                onClick={() => openLightbox(i)}
                className={`relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#EAE5DC] cursor-pointer group shadow-sm transition-all duration-500 ${
                  isDimmed ? "opacity-25 grayscale" : "opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                    photo.isBw ? "filter grayscale contrast-[1.08]" : ""
                  }`}
                  quality={85}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                    <Maximize2 size={16} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-widest font-sans flex items-center justify-between">
                  <span>{photo.title}</span>
                  <span className="text-[#A58A5C]">{photo.location}</span>
                </div>
              </div>
            );
          })}

          {/* Row 2: Photo 4, [EDITORIAL CARD], Photo 5, Photo 6 */}
          {/* Photo 4 */}
          {(() => {
            const photo = allPhotos[4];
            const isDimmed =
              (filterMode === "bw" && !photo.isBw) ||
              (filterMode === "color" && photo.isBw);

            return (
              <div
                onClick={() => openLightbox(4)}
                className={`relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#EAE5DC] cursor-pointer group shadow-sm transition-all duration-500 ${
                  isDimmed ? "opacity-25 grayscale" : "opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                    photo.isBw ? "filter grayscale contrast-[1.08]" : ""
                  }`}
                  quality={85}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                    <Maximize2 size={16} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-widest font-sans flex items-center justify-between">
                  <span>{photo.title}</span>
                  <span className="text-[#A58A5C]">{photo.location}</span>
                </div>
              </div>
            );
          })()}

          {/* EXACT EDITORIAL CARD (Matching House On The Clouds Screenshot 8) */}
          <div className="relative w-full aspect-[4/5] max-h-[460px] bg-white flex flex-col items-center justify-center p-6 text-center shadow-sm border border-[#191815]/5">
            <p className="font-sans text-[11px] sm:text-[13px] uppercase tracking-[0.25em] text-[#6B6760] font-light mb-1">
              some of the most
            </p>
            <h3
              className="font-serif italic text-4xl sm:text-5xl md:text-6xl text-[#191815] font-light tracking-wide my-1"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              &ldquo;ICONIC&rdquo;
            </h3>
            <p className="font-serif text-[#191815] text-lg sm:text-2xl font-light tracking-widest uppercase mt-1">
              wedding images
            </p>
            <div className="w-8 h-[1px] bg-[#A58A5C] mt-4" />
          </div>

          {/* Photo 5 */}
          {(() => {
            const photo = allPhotos[5];
            const isDimmed =
              (filterMode === "bw" && !photo.isBw) ||
              (filterMode === "color" && photo.isBw);

            return (
              <div
                onClick={() => openLightbox(5)}
                className={`relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#EAE5DC] cursor-pointer group shadow-sm transition-all duration-500 ${
                  isDimmed ? "opacity-25 grayscale" : "opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                    photo.isBw ? "filter grayscale contrast-[1.08]" : ""
                  }`}
                  quality={85}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                    <Maximize2 size={16} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-widest font-sans flex items-center justify-between">
                  <span>{photo.title}</span>
                  <span className="text-[#A58A5C]">{photo.location}</span>
                </div>
              </div>
            );
          })()}

          {/* Photo 6 */}
          {(() => {
            const photo = allPhotos[6];
            const isDimmed =
              (filterMode === "bw" && !photo.isBw) ||
              (filterMode === "color" && photo.isBw);

            return (
              <div
                onClick={() => openLightbox(6)}
                className={`relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#EAE5DC] cursor-pointer group shadow-sm transition-all duration-500 ${
                  isDimmed ? "opacity-25 grayscale" : "opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                    photo.isBw ? "filter grayscale contrast-[1.08]" : ""
                  }`}
                  quality={85}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                    <Maximize2 size={16} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-widest font-sans flex items-center justify-between">
                  <span>{photo.title}</span>
                  <span className="text-[#A58A5C]">{photo.location}</span>
                </div>
              </div>
            );
          })()}

          {/* Row 3: Photos 7, 8, 9, 10 */}
          {allPhotos.slice(7, 11).map((photo, i) => {
            const isDimmed =
              (filterMode === "bw" && !photo.isBw) ||
              (filterMode === "color" && photo.isBw);

            return (
              <div
                key={photo.id}
                onClick={() => openLightbox(i + 7)}
                className={`relative w-full aspect-[4/5] max-h-[460px] overflow-hidden bg-[#EAE5DC] cursor-pointer group shadow-sm transition-all duration-500 ${
                  isDimmed ? "opacity-25 grayscale" : "opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                    photo.isBw ? "filter grayscale contrast-[1.08]" : ""
                  }`}
                  quality={85}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110">
                    <Maximize2 size={16} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] tracking-widest font-sans flex items-center justify-between">
                  <span>{photo.title}</span>
                  <span className="text-[#A58A5C]">{photo.location}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Luxury Full-Screen Lightbox Modal with EXIF Details */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          {/* Top Bar with Counter and Close */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-50">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-[#A58A5C] font-sans">
                {String(lightboxIndex + 1).padStart(2, "0")} / {String(allPhotos.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline-block w-4 h-[1px] bg-white/30" />
              <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-white/70 font-sans">
                {allPhotos[lightboxIndex].category}
              </span>
            </div>
            <button
              onClick={closeLightbox}
              className="w-10 h-10 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>
          </div>

          {/* Prev Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:border-[#A58A5C] transition-colors cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight size={24} />
          </button>

          {/* Active Image Container */}
          <div
            className="relative max-w-4xl max-h-[85vh] w-full h-full p-2 sm:p-4 flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={allPhotos[lightboxIndex].src}
                alt={allPhotos[lightboxIndex].title}
                className="max-h-[70vh] max-w-full object-contain shadow-2xl"
              />
            </div>

            {/* Editorial Metadata Card */}
            <div className="mt-4 text-center text-white max-w-xl">
              <h4
                className="font-serif text-xl sm:text-2xl md:text-3xl font-light tracking-wide"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {allPhotos[lightboxIndex].title}
              </h4>
              <div className="flex items-center justify-center gap-3 text-[11px] text-[#A58A5C] uppercase tracking-[0.25em] font-sans mt-1">
                <span>{allPhotos[lightboxIndex].location}</span>
                <span>·</span>
                <span>Archival Fine-Art Master</span>
                <span>·</span>
                <span>35mm f/1.4</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
