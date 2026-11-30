import Link from "next/link";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export function Footer() {
  return (
    <footer className="w-full bg-[#EAE5DC] text-[#191815] border-t border-[#191815]/10 pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Main 3-Column Editorial Grid (matching House On The Clouds Screenshot 9) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-[#191815]/10">
          {/* Left: Stacked Wordmark Logo */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block group">
                <span
                  className="font-serif block text-3xl sm:text-4xl font-normal tracking-[0.14em] uppercase leading-none text-[#191815]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  THE
                  <br />
                  WEDDING
                  <br />
                  AFFAIRS
                </span>
              </Link>
              <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#A58A5C] mt-4 font-medium">
                Luxury Wedding Photography & Cinematic Films
              </p>
              <p className="font-sans text-xs text-[#6B6760] mt-2 max-w-xs font-light">
                Every love story deserves to be timeless. Crafted with heart in Ahmedabad,
                serving lovers worldwide.
              </p>
            </div>

            {/* Social Link */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://www.instagram.com/theweddingaffair.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#191815]/20 flex items-center justify-center text-[#191815] hover:bg-[#A58A5C] hover:border-[#A58A5C] hover:text-white transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Center: Location & Quick Navigation */}
          <div className="md:col-span-4 flex flex-col justify-between space-y-4 font-sans text-xs">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6B6760] font-semibold mb-3">
                Presence
              </p>
              <p className="font-sans text-sm font-light text-[#191815]">
                Ahmedabad · Gujarat · Worldwide
              </p>
            </div>

            <div className="space-y-2 pt-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#6B6760] font-semibold mb-2">
                Explore
              </p>
              <div className="flex flex-col space-y-1.5">
                <Link href="/photography" className="hover:text-[#A58A5C] transition-colors">
                  Photography Portfolio
                </Link>
                <Link href="/films" className="hover:text-[#A58A5C] transition-colors">
                  Cinematic Wedding Films
                </Link>
                <Link href="/stories" className="hover:text-[#A58A5C] transition-colors">
                  Featured Stories
                </Link>
                <Link href="/about" className="hover:text-[#A58A5C] transition-colors">
                  Our Philosophy & Story
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Direct Contact */}
          <div className="md:col-span-3 flex flex-col justify-start space-y-4 font-sans">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#6B6760] font-semibold mb-2">
              Conversations
            </p>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#A58A5C] font-sans">
                Direct Line
              </p>
              <a
                href="tel:+919898609560"
                className="font-serif text-lg text-[#191815] hover:text-[#A58A5C] transition-colors block"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                +91 98986 09560
              </a>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#A58A5C] font-sans">
                Electronic Mail
              </p>
              <a
                href="mailto:theweddingaffairr@gmail.com"
                className="font-sans text-xs text-[#191815] hover:text-[#A58A5C] transition-colors block"
              >
                theweddingaffairr@gmail.com
              </a>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="btn-gold w-full text-center"
              >
                Book Your Wedding Date
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Minimal Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6B6760] font-sans font-light gap-4">
          <p>
            © {new Date().getFullYear()} The Wedding Affairs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#191815] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-[#191815] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
