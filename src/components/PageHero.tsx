import Image from "next/image";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
  backgroundImage: string;
  dark?: boolean;
}

export function PageHero({
  label,
  title,
  subtitle,
  backgroundImage,
  dark = false,
}: PageHeroProps) {
  return (
    <section className="relative w-full h-[60vh] min-h-[460px] max-h-[700px] overflow-hidden bg-[#121212] flex items-end">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter grayscale brightness-[0.7] contrast-[1.1]"
          quality={90}
        />
        <div
          className={`absolute inset-0 ${
            dark
              ? "bg-black/70"
              : "bg-gradient-to-t from-black/85 via-black/40 to-black/30"
          }`}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-16 md:pb-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#A58A5C]" />
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium">
              {label}
            </p>
          </div>
          <h1
            className="font-serif text-white font-light text-4xl sm:text-6xl md:text-7xl leading-tight mb-4 drop-shadow-sm"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/80 font-sans font-light text-sm sm:text-base max-w-lg leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
