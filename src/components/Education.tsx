"use client";

import React from "react";
import { GraduationCap, Award, CheckCircle2 } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const certificates = [
  "Microsoft Full-Stack Developer Professional Certificate",
  "Programming with JavaScript",
  "Introduction to Frontend Development",
  "Python Basics",
  "Version Control",
  "Python Classes & Inheritance",
];

export default function Education() {
  return (
    <section id="education" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
      <div className="max-w-4xl mx-auto space-y-7 sm:space-y-8">
        <div>
          <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
            EDUCATION
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Learning
          </h2>
        </div>

        <AnimateOnScroll>
          <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:border-blue-300 transition-colors duration-200">
            <div>
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <GraduationCap className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Undergraduate Degree
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                BS Software Engineering
              </h3>
              <p className="text-slate-600 text-sm sm:text-base mt-1">
                University of Management and Technology (UMT), Lahore
              </p>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm font-semibold w-fit shrink-0">
              2022 – 2026
            </span>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll delay={80}>
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 text-blue-600 mb-3">
              <Award className="w-5 h-5" />
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Certificates &amp; Courses
              </h3>
            </div>
            <p className="text-slate-600 text-sm mb-5 leading-relaxed">
              Verified professional certificates completed via Coursera:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certificates.map((cert) => (
                <div
                  key={cert}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-white transition-all duration-150 text-slate-800 text-xs sm:text-sm font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
