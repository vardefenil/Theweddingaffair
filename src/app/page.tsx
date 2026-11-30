import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { Reveal } from "@/components/Reveal";
import { HeroSection } from "@/components/home/HeroSection";
import { KineticMarquee } from "@/components/home/KineticMarquee";
import { PressBar } from "@/components/home/PressBar";
import { StatsBar } from "@/components/home/StatsBar";
import { IntroSection } from "@/components/home/IntroSection";
import { GallerySection } from "@/components/home/GallerySection";
import { FilmsSection } from "@/components/home/FilmsSection";
import { ColorGradeSlider } from "@/components/home/ColorGradeSlider";
import { FeaturedStories } from "@/components/home/FeaturedStories";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CollectionsSection } from "@/components/home/CollectionsSection";
import { DateChecker } from "@/components/home/DateChecker";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InstagramSection } from "@/components/home/InstagramSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <LenisProvider>
      <Preloader />
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full">
          {/* 1. Multi-Slide Editorial Hero with Photo/Video Switcher */}
          <HeroSection />

          {/* 2. Kinetic Typographic Marquee */}
          <KineticMarquee />

          {/* 3. Prestigious Press & Publications Bar */}
          <PressBar />

          {/* 4. Animated Studio Milestone Counters */}
          <StatsBar />

          {/* 5. "A Modern Approach to an Age Old Tradition" Editorial Spread */}
          <Reveal>
            <IntroSection />
          </Reveal>

          {/* 6. The Iconic Wedding Images 4x3 Mosaic Grid with B&W / Color Switcher */}
          <Reveal>
            <GallerySection />
          </Reveal>

          {/* 7. "Stories In Motion" Cinematic Video Cards with Live Hover Previews */}
          <Reveal>
            <FilmsSection />
          </Reveal>

          {/* 8. Interactive Art of Color Grading Before/After Split Slider */}
          <Reveal>
            <ColorGradeSlider />
          </Reveal>

          {/* 9. Editorial Feature Banner & Story Quote */}
          <Reveal>
            <FeaturedStories />
          </Reveal>

          {/* 10. The 4-Step Bespoke Process & Fine-Art Deliverables */}
          <Reveal>
            <ProcessSection />
          </Reveal>

          {/* 11. Interactive Wedding Collections & Investment Guide */}
          <CollectionsSection />

          {/* 12. Live Studio Date Availability Concierge Widget */}
          <Reveal>
            <DateChecker />
          </Reveal>

          {/* 13. Philosophy Pillars (01 Emotion, 02 Artistry, 03 Storytelling) */}
          <Reveal>
            <PhilosophySection />
          </Reveal>

          {/* 14. Magazine Testimonials */}
          <Reveal>
            <TestimonialsSection />
          </Reveal>

          {/* 15. Instagram Live Showcase */}
          <Reveal>
            <InstagramSection />
          </Reveal>

          {/* 14. Final Reservation CTA */}
          <CtaSection />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
