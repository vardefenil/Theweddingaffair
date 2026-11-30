"use client";

import Image from "next/image";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ASSETS } from "@/lib/assets";

export function InstagramSection() {
  const images = ASSETS.instagram;

  return (
    <section className="w-full bg-[#F5F2EB] py-20 md:py-32 border-b border-[#191815]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#A58A5C] font-sans font-medium mb-3">
            Live Stream
          </p>
          <h2
            className="font-serif text-[#191815] font-light text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            A Little More Love
            <br />
            <span className="italic font-normal text-[#A58A5C]">on Instagram.</span>
          </h2>
        </div>

        {/* 4-column or 8-grid of Square Thumbnails (Never squished!) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4 mb-10">
          {images.map((imgSrc, i) => (
            <a
              key={i}
              href="https://www.instagram.com/theweddingaffair.co/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View post on Instagram"
              style={{ aspectRatio: "1 / 1" }}
              className="relative w-full aspect-square overflow-hidden bg-[#EAE5DC] group block shadow-sm"
            >
              <Image
                src={imgSrc}
                alt={`The Wedding Affairs Instagram Post ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                quality={88}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-center justify-center">
                <InstagramIcon
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110"
                />
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://www.instagram.com/theweddingaffair.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-dark"
          >
            <InstagramIcon size={16} />
            <span>Follow Our Journey @theweddingaffair.co</span>
          </a>
        </div>
      </div>
    </section>
  );
}
