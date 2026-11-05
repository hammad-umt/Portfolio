"use client";

import React from "react";
import { GraduationCap, BookOpen, Award, CheckCircle2 } from "lucide-react";

const certificates = [
  "Microsoft Full-Stack Developer Professional Certificate",
  "Software QA & Testing Foundations (Manual Testing, STLC)",
  "Postman API Testing & Automation Fundamentals",
  "Programming with JavaScript & Python Basics (Coursera)",
  "Version Control with Git & GitHub",
];

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 px-5 sm:px-8 bg-white border-y border-slate-200">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Section Header — 1:1 match with Mobile.pdf */}
        <div>
          <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
            EDUCATION
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Learning
          </h2>
        </div>

        {/* Education & Religious Distinction Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Degree Card — 1:1 match with Mobile.pdf */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <GraduationCap className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Undergraduate Degree</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                BS Software Engineering
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                University of Management and Technology (UMT), Lahore
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Session</span>
              <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-900">
                2022 to 2026
              </span>
            </div>
          </div>

          {/* Hafiz-e-Quran Distinction Card */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <BookOpen className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Religious Distinction</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Hafiz-e-Quran
              </h3>
              <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                Complete memorization of the Holy Quran with Tajweed — reflecting deep personal dedication, mental focus, and disciplined attention to detail.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Qualification</span>
              <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-blue-700 font-bold">
                Hifz-ul-Quran
              </span>
            </div>
          </div>
        </div>

        {/* Certificates Section — 1:1 match with Mobile.pdf */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2 text-blue-600 mb-3">
            <Award className="w-5 h-5" />
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              Certificates & Specialized Courses
            </h3>
          </div>
          <p className="text-slate-600 text-sm mb-5 leading-relaxed">
            Microsoft Full-Stack Developer Professional Certificate, plus Coursera coursework and specialized QA training:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certificates.map((cert) => (
              <div
                key={cert}
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
