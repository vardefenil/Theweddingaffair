import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { ASSETS } from "@/lib/assets";

export default function PrivacyPage() {
  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          <PageHero
            label="Legal & Trust"
            title="Privacy Policy"
            subtitle="How The Wedding Affairs respects and protects your personal milestones and private galleries."
            backgroundImage={ASSETS.heroOriginal}
          />
          <section className="py-20 md:py-28 max-w-3xl mx-auto px-6 space-y-8 font-sans text-sm text-[#6B6760] font-light leading-relaxed">
            <div>
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#191815] font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                1. Information We Collect
              </h2>
              <p>
                When you inquire with The Wedding Affairs via our website, email (theweddingaffairr@gmail.com), or WhatsApp (+91 98986 09560), we collect only the contact details and celebration information you voluntarily share so we can prepare a bespoke commission proposal.
              </p>
            </div>
            <div>
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#191815] font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                2. Private Client Galleries &amp; Confidentiality
              </h2>
              <p>
                Every couple&apos;s photographs and films are stored in encrypted archival storage. We respect your privacy preferences — if you prefer an unshared private collection, no imagery is ever published without your explicit consent.
              </p>
            </div>
            <div>
              <h2
                className="font-serif text-2xl sm:text-3xl text-[#191815] font-light mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                3. Contact Us
              </h2>
              <p>
                For any privacy or image-removal requests, please write to{" "}
                <a href="mailto:theweddingaffairr@gmail.com" className="text-[#A58A5C] underline">
                  theweddingaffairr@gmail.com
                </a>
                .
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
