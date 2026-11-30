"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

const STATS: StatItem[] = [
  {
    value: 150,
    suffix: "+",
    label: "Celebrations Documented",
    sublabel: "Weddings, Proposals & Milestones",
  },
  {
    value: 14,
    suffix: "+",
    label: "Cities & Destinations",
    sublabel: "Ahmedabad, Udaipur & Worldwide",
  },
  {
    value: 48,
    suffix: "h",
    label: "Social Teaser Delivery",
    sublabel: "Editorial Reel After Pheras",
  },
  {
    value: 4,
    suffix: "K",
    label: "Archival Master Cinema",
    sublabel: "Bespoke Color & Sound Design",
  },
];

function AnimatedCounter({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1400;
    const stepTime = 20;
    const steps = Math.ceil(duration / stepTime);
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [active, value]);

  return (
    <span
      className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-[#A58A5C] tracking-tight"
      style={{ fontFamily: "var(--font-cormorant)" }}
    >
      {display}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      ref={ref}
      className="w-full bg-[#121212] text-white py-16 md:py-20 border-y border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="text-center lg:text-left border-l border-[#A58A5C]/30 pl-5 sm:pl-6"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} active={inView} />
              <p className="font-sans text-xs uppercase tracking-[0.22em] text-white mt-2 font-medium">
                {stat.label}
              </p>
              <p className="font-sans text-[11px] text-white/55 font-light mt-1">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
