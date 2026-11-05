"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";

const NAV = [
  { label: "About",      id: "about"      },
  { label: "Skills",     id: "skills"     },
  { label: "Experience", id: "experience" },
  { label: "Work",       id: "work"       },
  { label: "Education",  id: "education"  },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [open,     setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-200",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3"
            : "bg-[#F8FAFC] py-5",
        ].join(" ")}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between">

          {/* wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-slate-900 font-bold text-lg tracking-tight hover:text-blue-600 transition-colors"
          >
            Hammad Ur Rehman
          </button>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV.map(n => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="text-slate-500 hover:text-slate-900 text-sm font-medium transition-colors"
              >
                {n.label}
              </button>
            ))}
          </nav>

          {/* desktop actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="/resume/Hammad-Ur-Rehman-Resume.pdf"
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-slate-600 text-xs font-semibold hover:border-slate-500 hover:text-slate-900 transition-colors bg-white"
            >
              <FileText className="w-3.5 h-3.5" />
              Résumé
            </a>
            <button
              onClick={() => go("contact")}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              Contact
            </button>
          </div>

          {/* mobile hamburger */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden p-1.5 text-slate-700 hover:text-blue-600 transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/30 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          {/* panel */}
          <div className="absolute top-0 right-0 w-72 h-full bg-white shadow-2xl flex flex-col pt-20 px-6 pb-8">
            <nav className="flex flex-col gap-1">
              {NAV.map(n => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className="text-left py-2.5 text-base font-medium text-slate-700 hover:text-blue-600 border-b border-slate-100 last:border-0 transition-colors"
                >
                  {n.label}
                </button>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2.5">
              <a
                href="/resume/Hammad-Ur-Rehman-Resume.pdf"
                download
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors"
              >
                <FileText className="w-4 h-4" />
                Download Résumé
              </a>
              <a
                href="https://www.linkedin.com/in/hammad-ur-rehman-b36b8229b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                LinkedIn Profile
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
