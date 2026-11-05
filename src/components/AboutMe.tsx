"use client";

import React from "react";
import { Building2, GraduationCap, MapPin, Smartphone, BookOpen, Code2 } from "lucide-react";

export default function AboutMe() {
  return (
    <section id="about" className="py-16 sm:py-24 px-5 sm:px-8 bg-white border-y border-slate-200">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Section Header — 1:1 match with Mobile.pdf */}
        <div>
          <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
            ABOUT ME
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            A developer who cares about quality
          </h2>
        </div>

        {/* Narrative Paragraphs — Mobile.pdf foundation + CureMD Avalon & Real Engineering Experience */}
        <div className="text-slate-700 space-y-4 text-base sm:text-lg leading-relaxed">
          <p>
            I graduated in Software Engineering from UMT, Lahore, and completed internships at 10Pearls Pakistan and Devsinn Technologies. Building web apps taught me where bugs like to hide.
          </p>
          <p>
            Now working as an <strong className="text-slate-900 font-semibold">Associate Software Quality Assurance Engineer at CureMD</strong>, I am actively testing the <strong className="text-blue-700 font-semibold">Avalon Application</strong> — CureMD&apos;s flagship Electronic Health Record (EHR) iOS app used by medical providers on iPhone and iPad.
          </p>
          <p className="text-slate-600 text-sm sm:text-base">
            My background building full-stack applications with ASP.NET Core, Next.js, and Node.js gives me an engineering advantage in QA: I understand API contracts, state management, edge cases, and asynchronous failure modes before the user encounters them.
          </p>
        </div>

        {/* Highlights Cards (No AI fluff — real credentials & facts) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {/* Card 1: Current Company & Avalon */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <Building2 className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Current Role</span>
            </div>
            <p className="text-sm font-bold text-slate-900">Associate Software QA</p>
            <p className="text-xs text-slate-600 mt-0.5">CureMD · Avalon EHR iOS</p>
          </div>

          {/* Card 2: Degree */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <GraduationCap className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Education</span>
            </div>
            <p className="text-sm font-bold text-slate-900">BS Software Engineering</p>
            <p className="text-xs text-slate-600 mt-0.5">UMT Lahore (2022–2026)</p>
          </div>

          {/* Card 3: Hafiz-e-Quran */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Honor</span>
            </div>
            <p className="text-sm font-bold text-slate-900">Hafiz-e-Quran</p>
            <p className="text-xs text-slate-600 mt-0.5">Complete Quran Hifz</p>
          </div>

          {/* Card 4: Location */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-blue-600 mb-2">
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Location</span>
            </div>
            <p className="text-sm font-bold text-slate-900">Lahore, Pakistan</p>
            <p className="text-xs text-slate-600 mt-0.5">On-site & Remote ready</p>
          </div>
        </div>
      </div>
    </section>
  );
}
