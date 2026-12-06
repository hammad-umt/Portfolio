"use client";

import React from "react";
import { Building2, GraduationCap, MapPin } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    label: "Current Role",
    title: "Associate Software QA",
    subtitle: "CureMD · iOS & Web EHR",
  },
  {
    icon: GraduationCap,
    label: "Education",
    title: "BS Software Engineering",
    subtitle: "UMT Lahore (2022–2026)",
  },
  {
    icon: MapPin,
    label: "Location",
    title: "Lahore, Pakistan",
    subtitle: "On-site & Remote ready",
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
        <div>
          <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
            ABOUT ME
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            A developer who cares about quality
          </h2>
        </div>

        <div className="text-slate-700 space-y-4 text-base sm:text-lg leading-relaxed">
          <p>
            I graduated in Software Engineering from UMT, Lahore, and completed internships at 10Pearls Pakistan and Devsinn Technologies. Building web apps taught me where bugs like to hide.
          </p>
          <p>
            Now working as an{" "}
            <strong className="text-slate-900 font-semibold">
              Associate Software Quality Assurance Engineer at CureMD
            </strong>
            , I focus on manual testing, clear test cases, helpful bug reports, and API checks — including end-to-end QA for CureMD&apos;s Electronic Health Record (EHR) iOS application on iPhone and iPad.
          </p>
          <p className="text-slate-600 text-sm sm:text-base">
            My background building full-stack applications with ASP.NET Core, Next.js, and Node.js gives me an engineering advantage in QA: I understand API contracts, state management, edge cases, and asynchronous failure modes before the user encounters them.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-white hover:shadow-xs hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-center gap-2 text-blue-600 mb-2">
                  <Icon className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-600 mt-0.5">{item.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
