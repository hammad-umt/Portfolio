"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export default function StickyWhatsapp() {
  const handleOpen = () => {
    window.open("https://wa.me/923349711129?text=Hi%20Hammad", "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleOpen}
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 h-12 w-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:bg-[#20bd5a] active:scale-95 cursor-pointer animate-scale-in"
      aria-label="Chat on WhatsApp"
    >
      <span className="pointer-events-none absolute right-14 top-1/2 hidden -translate-y-1/2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 md:block whitespace-nowrap">
        Chat on WhatsApp
      </span>
      <MessageCircle className="w-6 h-6 fill-white stroke-none" />
    </button>
  );
}
