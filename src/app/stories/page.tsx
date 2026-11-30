"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { CtaSection } from "@/components/home/CtaSection";
import { ASSETS } from "@/lib/assets";

type StoryCategory = "All" | "Baby Shower & Maternity" | "Proposals" | "Weddings" | "Vaastu & Heritage";

const CATEGORIES: StoryCategory[] = [
  "All",
  "Baby Shower & Maternity",
  "Proposals",
  "Weddings",
  "Vaastu & Heritage",
];

const STORIES_LIST = [
  {
    id: "1",
    couple: "Khushi & Dhruvin Trivedi",
    location: "Ahmedabad, Gujarat · 25 July",
    category: "Baby Shower & Maternity Celebration",
    filterKey: "Baby Shower & Maternity" as StoryCategory,
    cover: "/photos/theweddingaffair.co_1784954745_3948807988750490048_46902967535.jpg",
    excerpt:
      "Before they become someone's parents, they are still two souls learning a new kind of love. Waiting for the smallest hands that will change their world forever.",
  },
  {
    id: "2",
    couple: "Ashik & Sanjana",
    location: "Australia · Ahmedabad",
    category: "Cinematic Proposal Story",
    filterKey: "Proposals" as StoryCategory,
    cover: "/photos/theweddingaffair.co_1794923046_4032417869520704673_46902967535.jpg",
    excerpt:
      "Traveling all the way from Australia for an intimate surprise proposal under the night sky — where Sanjana shares her deepest feelings for Ashik in a moment they will return to, long after tonight.",
  },
  {
    id: "3",
    couple: "Aayushi & Aryan",
    location: "Ahmedabad, Gujarat",
    category: "Heritage Wedding",
    filterKey: "Weddings" as StoryCategory,
    cover: "/photos/aayushi-aryan-poster.jpg",
    excerpt:
      "A grand wedding celebration in Ahmedabad — radiant bridal entry under a phulon ki chadar, sacred rituals, and unforgettable emotional joy.",
  },
  {
    id: "4",
    couple: "Vaastu Poojan · Gujarati Home",
    location: "Gujarat · Golden Gala × TWA",
    category: "Vaastu Poojan & Heritage Home",
    filterKey: "Vaastu & Heritage" as StoryCategory,
    cover: "/photos/vaastu-poojan-poster.jpg",
    excerpt:
      "Sacred Gujarati Vaastu Poojan rituals welcoming auspicious energy into a new family home, captured in collaboration with Golden Gala.",
  },
];

export default function StoriesPage() {
  const [activeCategory, setActiveCategory] = useState<StoryCategory>("All");

  const filteredStories =
    activeCategory === "All"
      ? STORIES_LIST
      : STORIES_LIST.filter((s) => s.filterKey === activeCategory);

  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          <PageHero
            label="Visual Stories"
            title="Every Love Story is Unique"
            subtitle="Explore the intimate celebrations, proposals, baby showers, and grand weddings we have had the privilege to document."
            backgroundImage={ASSETS.heroOriginal}
          />

          <section className="py-20 md:py-32 max-w-[1440px] mx-auto px-6 md:px-12">
            {/* Story Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-16 pb-8 border-b border-[#191815]/10">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === "All"
                    ? STORIES_LIST.length
                    : STORIES_LIST.filter((s) => s.filterKey === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 text-[10px] uppercase tracking-[0.22em] font-sans transition-all duration-300 border cursor-pointer ${
                      isActive
                        ? "bg-[#191815] text-white border-[#191815]"
                        : "bg-transparent text-[#6B6760] border-[#191815]/15 hover:border-[#A58A5C] hover:text-[#191815]"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="space-y-20 md:space-y-32">
              {filteredStories.map((story, i) => (
                <article
                  key={story.id}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center ${
                    i % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative w-full aspect-[16/10] max-h-[500px] overflow-hidden bg-[#EAE5DC] shadow-md group border border-[#191815]/10">
                      <Image
                        src={story.cover}
                        alt={story.couple}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center filter contrast-[1.06] transition-transform duration-700 group-hover:scale-104"
                        quality={90}
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                    </div>
                  </div>

                  <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="max-w-md">
                      <p className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium mb-2">
                        {story.category} · {story.location}
                      </p>
                      <h2
                        className="font-serif text-[#191815] font-light text-3xl sm:text-4xl md:text-5xl mb-4"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {story.couple}
                      </h2>
                      <div className="w-10 h-[1px] bg-[#A58A5C] mb-6" />
                      <p className="font-sans text-[#6B6760] text-sm md:text-base leading-relaxed font-light mb-8">
                        {story.excerpt}
                      </p>
                      <Link
                        href={`/stories/${story.id}`}
                        className="btn-outline-dark"
                      >
                        <span>View Full Story</span>
                        <ArrowRight size={14} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                </article>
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
