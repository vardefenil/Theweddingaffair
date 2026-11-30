"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { CtaSection } from "@/components/home/CtaSection";
import { ASSETS } from "@/lib/assets";

const STORIES_DATA: Record<
  string,
  {
    couple: string;
    location: string;
    category: string;
    cover: string;
    date: string;
    quote?: string;
    description: string;
    videoSrc?: string;
    photos: string[];
  }
> = {
  "1": {
    couple: "Khushi & Dhruvin Trivedi",
    location: "Ahmedabad, Gujarat",
    category: "Baby Shower & Maternity Celebration",
    cover: "/photos/theweddingaffair.co_1784954745_3948807988750490048_46902967535.jpg",
    date: "25 July",
    quote:
      "Before they become someone's parents, they are still two souls learning a new kind of love. Waiting for the smallest hands that will change their world forever.",
    description:
      "Documented on 25 July in Ahmedabad, this maternity and baby shower celebration for Khushi and Dhruvin Trivedi captures the pure anticipation, tender laughter, and heartfelt devotion between two partners turning into parents. A chapter we will always remember with profound fondness.",
    videoSrc: "/videos/theweddingaffair.co_1785054640_3949642109292109526_46902967535.mp4",
    photos: [
      "/photos/theweddingaffair.co_1784954745_3948807988750490048_46902967535.jpg",
      "/photos/theweddingaffair.co_1784954745_3948807991417930924_46902967535.jpg",
      "/photos/theweddingaffair.co_1784954745_3948807982073233903_46902967535.jpg",
      "/photos/theweddingaffair.co_1784954745_3948807970404569896_46902967535.jpg",
      "/photos/theweddingaffair.co_1784954745_3948807974380661192_46902967535.jpg",
      "/photos/theweddingaffair.co_1784954745_3948807977828581508_46902967535.jpg",
    ],
  },
  "2": {
    couple: "Ashik & Sanjana",
    location: "Australia · Ahmedabad",
    category: "Cinematic Proposal Celebration",
    cover: "/photos/theweddingaffair.co_1794923046_4032417869520704673_46902967535.jpg",
    date: "November 2026",
    quote: "A moment they will return to, long after tonight.",
    description:
      "Living in Australia, Ashik and Sanjana traveled back home for an intimate, thoughtfully orchestrated surprise proposal under the night sky. Surrounded by glowing candlelight, white florals, and a custom 'Will You Marry Me?' arch, Sanjana shared her heartfelt feelings for Ashik in a deeply personal, cinematic proposal film.",
    videoSrc: "/videos/snapgram.io_axt7ntrwgndf.mp4",
    photos: [
      "/photos/theweddingaffair.co_1794923046_4032417869520704673_46902967535.jpg",
      "/photos/theweddingaffair.co_1794923046_4032417871542462722_46902967535.jpg",
      "/photos/theweddingaffair.co_1794923046_4032417873933299077_46902967535.jpg",
      "/photos/theweddingaffair.co_1794923046_4032417875728446879_46902967535.jpg",
      "/photos/theweddingaffair.co_1794923046_4032417877993342986_46902967535.jpg",
    ],
  },
  "3": {
    couple: "Aayushi & Aryan",
    location: "Ahmedabad, Gujarat",
    category: "Heritage Wedding",
    cover: "/photos/aayushi-aryan-poster.jpg",
    date: "Ahmedabad",
    description:
      "A radiant wedding celebration in Ahmedabad for Aayushi & Aryan — from the emotional bridal entry flanked by family under a canopy of flowers to the sacred rituals and timeless joy.",
    videoSrc: "/videos/theweddingaffair.co_1784361242_3943829987805916188_46902967535.mp4",
    photos: [
      "/photos/aayushi-aryan-poster.jpg",
      ASSETS.mosaic[1].src,
      ASSETS.mosaic[2].src,
      ASSETS.mosaic[3].src,
      ASSETS.mosaic[5].src,
      ASSETS.mosaic[6].src,
    ],
  },
  "4": {
    couple: "Vaastu Poojan · Gujarati Home",
    location: "Gujarat · Golden Gala × TWA",
    category: "Vaastu Poojan & Heritage",
    cover: "/photos/vaastu-poojan-poster.jpg",
    date: "Gujarat",
    description:
      "Sacred Gujarati Vaastu Poojan ceremony welcoming auspicious blessings, warmth, and timeless traditions into a new family home, documented in collaboration with Golden Gala.",
    videoSrc: "/videos/golden_galaevents_1790052030_3991566579134462344_69163994155.mp4",
    photos: [
      "/photos/vaastu-poojan-poster.jpg",
      ASSETS.mosaic[7].src,
      ASSETS.mosaic[8].src,
      ASSETS.mosaic[9].src,
    ],
  },
};

export default function StoryDetailPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "1";
  const story = STORIES_DATA[id] || STORIES_DATA["1"];

  if (!story) {
    return notFound();
  }

  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          {/* Story Hero */}
          <section className="relative w-full h-[70vh] min-h-[480px] max-h-[800px] bg-[#121212] overflow-hidden flex items-end">
            <div className="absolute inset-0 z-0">
              <Image
                src={story.cover}
                alt={story.couple}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center filter grayscale brightness-[0.72] contrast-[1.08]"
                quality={92}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
            </div>

            <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-16 md:pb-20 text-white">
              <div className="max-w-3xl">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium block mb-3">
                  {story.category} · {story.location}
                </span>
                <h1
                  className="hero-title text-white mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {story.couple}
                </h1>
                <p className="font-sans text-xs sm:text-sm text-white/70 font-light tracking-widest uppercase">
                  Documented in {story.date}
                </p>
              </div>
            </div>
          </section>

          {/* Story Narrative */}
          <section className="py-16 md:py-24 max-w-3xl mx-auto px-6 text-center">
            {story.quote && (
              <blockquote className="font-serif text-2xl sm:text-3xl text-[#191815] font-light leading-relaxed italic mb-8" style={{ fontFamily: "var(--font-cormorant)" }}>
                &ldquo;{story.quote}&rdquo;
              </blockquote>
            )}
            <div className="w-12 h-[1px] bg-[#A58A5C] mx-auto mb-8" />
            <p className="font-sans text-[#6B6760] text-sm md:text-base leading-relaxed font-light mb-8">
              {story.description}
            </p>
            <div className="w-12 h-[1px] bg-[#A58A5C] mx-auto" />
          </section>

          {/* Embedded Cinematic Film (If Available) */}
          {story.videoSrc && (
            <section className="pb-16 md:pb-24 max-w-5xl mx-auto px-6">
              <div className="text-center mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#A58A5C] font-sans font-medium block mb-1">
                  Cinematic Chapter
                </span>
                <h3
                  className="font-serif text-2xl sm:text-3xl font-light text-[#191815]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  The Film — For The Days That Matter
                </h3>
              </div>
              <div className="relative w-full aspect-video bg-black rounded-sm overflow-hidden shadow-2xl border border-[#191815]/10">
                <video
                  src={story.videoSrc}
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </section>
          )}

          {/* Gallery Grid of Story */}
          <section className="pb-24 md:pb-36 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="text-center mb-10">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#A58A5C] font-sans font-medium block mb-1">
                Visual Essay
              </span>
              <h3
                className="font-serif text-2xl sm:text-3xl font-light text-[#191815]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Curated Frames
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {story.photos.map((src, i) => (
                <div
                  key={i}
                  className="relative w-full aspect-[4/5] max-h-[500px] overflow-hidden bg-[#EAE5DC] shadow-sm group border border-[#191815]/5"
                >
                  <Image
                    src={src}
                    alt={`${story.couple} photograph ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    quality={88}
                  />
                </div>
              ))}
            </div>

            {/* Navigation links */}
            <div className="mt-16 flex items-center justify-between border-t border-[#191815]/10 pt-8">
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-sans text-[#191815] hover:text-[#A58A5C] transition-colors"
              >
                <ArrowLeft size={16} />
                All Stories
              </Link>
              <Link
                href="/contact"
                className="btn-gold"
              >
                Inquire For Your Celebration
                <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          </section>

          <CtaSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
