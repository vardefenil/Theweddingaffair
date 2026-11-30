"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Logo } from "@/components/Logo";

const NAV_ITEMS = [
  { href: "/photography", label: "Photography" },
  { href: "/films", label: "Films" },
  { href: "/stories", label: "Stories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  const useLightHeader = !scrolled && isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#F5F2EB]/95 backdrop-blur-md py-4 shadow-sm border-b border-[#191815]/10"
            : isHome
            ? "bg-gradient-to-b from-black/70 via-black/30 to-transparent py-6"
            : "bg-[#F5F2EB] py-5 border-b border-[#191815]/10"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Logo light={useLightHeader} />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[11px] uppercase tracking-[0.2em] font-sans transition-all duration-300 relative py-1 ${
                    useLightHeader
                      ? active
                        ? "text-[#A58A5C] font-medium"
                        : "text-white/90 hover:text-white"
                      : active
                      ? "text-[#A58A5C] font-medium"
                      : "text-[#191815]/80 hover:text-[#191815]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A58A5C]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="https://www.instagram.com/theweddingaffair.co/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`p-2 transition-colors duration-300 ${
                useLightHeader
                  ? "text-white/80 hover:text-white"
                  : "text-[#191815]/80 hover:text-[#A58A5C]"
              }`}
            >
              <InstagramIcon size={18} />
            </a>

            <Link
              href="/contact"
              className={`text-[11px] uppercase tracking-[0.2em] font-sans px-6 py-2.5 transition-all duration-300 border ${
                useLightHeader
                  ? "bg-[#A58A5C] text-white border-[#A58A5C] hover:bg-white hover:text-[#191815] hover:border-white"
                  : "bg-[#191815] text-white border-[#191815] hover:bg-[#A58A5C] hover:border-[#A58A5C]"
              }`}
            >
              Get In Touch
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 transition-colors ${
              useLightHeader ? "text-white" : "text-[#191815]"
            }`}
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#F5F2EB] flex flex-col justify-between p-8 pt-28 lg:hidden animate-fade-in">
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A58A5C]">
              Navigation
            </p>
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`font-serif text-3xl font-light tracking-wide transition-colors ${
                  pathname === "/" ? "text-[#A58A5C]" : "text-[#191815]"
                }`}
              >
                Home
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-serif text-3xl font-light tracking-wide transition-colors ${
                    pathname === item.href
                      ? "text-[#A58A5C]"
                      : "text-[#191815]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-[#191815]/10 pt-6 space-y-4">
            <a
              href="https://www.instagram.com/theweddingaffair.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#191815]"
            >
              <InstagramIcon size={18} />
              <span>@theweddingaffair.co</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center bg-[#191815] text-white py-3 text-xs uppercase tracking-[0.2em]"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
