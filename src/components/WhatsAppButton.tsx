"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phoneNumber = "919898609560";
  const message = encodeURIComponent(
    "Hello The Wedding Affairs, I would like to inquire about wedding photography and cinematic films for our upcoming celebration."
  );
  const waUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <aside aria-label="Direct Studio Concierge" className="fixed bottom-6 right-6 z-40">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-2.5 px-4 py-2.5 bg-[#191815] text-white border border-[#A58A5C]/40 rounded-full shadow-2xl backdrop-blur-md transition-all duration-400 hover:scale-105 hover:bg-[#121212] hover:border-[#A58A5C] cursor-pointer"
        aria-label="Direct WhatsApp Concierge"
      >
        <div className="relative flex items-center justify-center">
          <MessageCircle size={16} className="text-[#A58A5C] group-hover:scale-110 transition-transform" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500" />
        </div>

        <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-white/95">
          VIP Concierge
        </span>

        {/* Hover Tooltip */}
        <span className="absolute bottom-full right-0 mb-2 hidden sm:group-hover:block whitespace-nowrap bg-black/90 text-white text-[10px] uppercase tracking-[0.2em] font-sans px-3 py-1.5 rounded-sm border border-white/10 shadow-xl pointer-events-none transition-opacity">
          Chat With Creative Director
        </span>
      </a>
    </aside>
  );
}
