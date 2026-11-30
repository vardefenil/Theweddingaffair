"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { CtaSection } from "@/components/home/CtaSection";
import { ASSETS } from "@/lib/assets";

const CATEGORIES = ["All", "Portraits", "Bridal", "Wedding", "Candid", "Rituals", "Pre-Wedding"];

export default function PhotographyPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allPhotos = ASSETS.mosaic;
  const filtered =
    activeCategory === "All"
      ? allPhotos
      : allPhotos.filter((p) => p.category === activeCategory);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filtered.length);
    }
  };

  const prevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
    }
  };

  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          {/* Page Hero */}
          <PageHero
            label="Photography"
            title="A Visual Language of Love"
            subtitle="Every photograph is a preserved memory — capturing both quiet intimacies and grand ceremonies."
            backgroundImage={ASSETS.heroOriginal}
          />

          {/* Gallery Content */}
          <section className="py-20 md:py-32 max-w-[1440px] mx-auto px-6 md:px-12">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[11px] uppercase tracking-[0.2em] font-sans px-5 py-2.5 transition-all duration-300 border cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#191815] text-white border-[#191815]"
                      : "bg-transparent text-[#6B6760] border-[#191815]/15 hover:border-[#191815] hover:text-[#191815]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid with 4:5 Aspect Ratio Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filtered.map((photo, i) => (
                <div
                  key={photo.id}
                  onClick={() => openLightbox(i)}
                  className="group relative w-full aspect-[4/5] max-h-[520px] overflow-hidden bg-[#EAE5DC] cursor-pointer shadow-sm border border-[#191815]/5"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover object-center transition-transform duration-700 group-hover:scale-105 ${
                      photo.isBw ? "filter grayscale contrast-[1.08]" : ""
                    }`}
                    quality={90}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                    <Maximize2 size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                    <p className="font-serif text-xl font-light">{photo.title}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#A58A5C] font-sans mt-0.5">
                      {photo.location} · {photo.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Lightbox Modal */}
          {lightboxIndex !== null && filtered[lightboxIndex] && (
            <div
              className="lightbox-modal animate-fade-in"
              onClick={closeLightbox}
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 z-50 text-white/80 hover:text-white p-2 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={32} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-white p-3 cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft size={40} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-white p-3 cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight size={40} />
              </button>

              <div
                className="relative max-w-4xl max-h-[85vh] w-full h-full p-4 flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={filtered[lightboxIndex].src}
                    alt={filtered[lightboxIndex].title}
                    className="max-h-[80vh] max-w-full object-contain shadow-2xl"
                  />
                </div>
                <div className="mt-4 text-center text-white">
                  <h4 className="font-serif text-2xl font-light">
                    {filtered[lightboxIndex].title}
                  </h4>
                  <p className="text-xs text-[#A58A5C] tracking-[0.2em] uppercase font-sans mt-1">
                    {filtered[lightboxIndex].location} · {filtered[lightboxIndex].category}
                  </p>
                </div>
              </div>
            </div>
          )}

          <CtaSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
