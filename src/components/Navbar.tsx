"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Experience", href: "experience" },
  { name: "Work", href: "work" },
  { name: "Education", href: "education" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs py-3.5"
          : "bg-[#F8FAFC]/90 backdrop-blur-xs py-5"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Name — matching Mobile.pdf */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-slate-900 font-bold text-lg sm:text-xl tracking-tight hover:text-blue-600 transition-colors cursor-pointer text-left"
        >
          Hammad Ur Rehman
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-slate-600 hover:text-blue-600 text-sm font-medium transition-colors cursor-pointer"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="/resume/Hammad-Ur-Rehman-Resume.pdf"
            download="Hammad-Ur-Rehman-Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900 transition-colors bg-white shadow-2xs"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            Resume
          </a>

          {/* Contact Button — 1:1 match with Mobile.pdf header */}
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all shadow-xs cursor-pointer inline-flex items-center gap-1.5"
          >
            Contact
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 shadow-lg">
          <div className="flex flex-col gap-3.5">
            {navLinks.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-left text-slate-700 hover:text-blue-600 text-base font-medium py-1 cursor-pointer"
              >
                {item.name}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href="/resume/Hammad-Ur-Rehman-Resume.pdf"
                download="Hammad-Ur-Rehman-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50"
              >
                <FileText className="w-4 h-4 text-slate-500" />
                Download Résumé
              </a>
              <a
                href="https://www.linkedin.com/in/hammad-ur-rehman-b36b8229b/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
              >
                LinkedIn Profile
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
