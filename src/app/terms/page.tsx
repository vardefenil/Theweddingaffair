import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { ASSETS } from "@/lib/assets";

export default function TermsPage() {
  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          <PageHero
            label="Commission Guidelines"
            title="Terms & Conditions"
            subtitle="Clear, transparent terms for every celebration we document."
            backgroundImage={ASSETS.heroOriginal}
          />
          <section className="py-20 md:py-28 max-w-3xl mx-auto px-6 space-y-8 font-sans text-sm text-[#6B6760] font-light leading-relaxed">
            <div>
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#191815] font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                1. Booking &amp; Date Reservation
              </h2>
              <p>
                Wedding and milestone dates are exclusively reserved upon receipt of the signed commission agreement and booking retainer.
              </p>
            </div>
            <div>
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#191815] font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                2. Delivery Timelines
              </h2>
              <p>
                A 60-second social teaser reel is delivered within 48 hours of the main ceremony. Curated fine-art photo galleries and 4K cinematic films undergo bespoke color grading and sound design and are delivered within the agreed post-production schedule.
              </p>
            </div>
            <div>
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#191815] font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                3. Copyright &amp; Personal Print Rights
              </h2>
              <p>
                Clients receive full personal print and sharing rights for all delivered photographs and films. Commercial redistribution requires prior written permission from The Wedding Affairs.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
