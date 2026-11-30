"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
          }, 350);
          return 100;
        }
        return prev + 3;
      });
    }, 24);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999999] bg-[#121212] text-white flex flex-col justify-between p-8 sm:p-12 md:p-16 select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white/50 text-[10px] uppercase tracking-[0.3em] font-sans">
            <span>The Wedding Affairs</span>
            <span>Est. 2021 · Gujarat, India</span>
          </div>

          {/* Center Brandmark Reveal */}
          <div className="text-center my-auto flex flex-col items-center">
            {/* Luxury Rotating Monogram Ring */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-6 flex items-center justify-center">
              <motion.svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="#A58A5C"
                  strokeWidth="0.8"
                  strokeDasharray="4 4"
                  opacity="0.6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
              </motion.svg>
              <span
                className="font-serif text-2xl sm:text-3xl tracking-[0.2em] text-[#A58A5C] font-light ml-1"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                TWA
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-block"
            >
              <h2
                className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.25em] uppercase text-white font-light mb-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                The Wedding Affairs
              </h2>
              <div className="w-16 h-[1px] bg-[#A58A5C] mx-auto my-3" />
              <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#A58A5C]">
                Luxury Wedding Photography &amp; Cinematic Films
              </p>
              <p className="font-sans text-[9px] uppercase tracking-[0.25em] text-white/40 mt-1">
                Ahmedabad · Worldwide
              </p>
            </motion.div>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center justify-between text-[11px] font-sans tracking-widest text-white/50 mb-2">
              <span className="uppercase text-[9px] tracking-[0.25em] text-[#A58A5C]">
                Loading Cinematic Experience
              </span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-[1px] bg-white/15 overflow-hidden relative">
              <motion.div
                className="h-full bg-[#A58A5C]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
