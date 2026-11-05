"use client";

import React from "react";
import { Building2, Calendar, MapPin, CheckCircle2, Smartphone } from "lucide-react";

interface JobExperience {
  period: string;
  location: string;
  role: string;
  company: string;
  isCurrent?: boolean;
  projectFocus?: string;
  summary: string;
  bullets: string[];
}

const experiences: JobExperience[] = [
  {
    period: "Feb 2026 – Present",
    location: "Lahore, Pakistan",
    role: "Associate Software Quality Assurance Engineer",
    company: "CureMD",
    isCurrent: true,
    projectFocus: "Avalon EHR iOS Application",
    summary:
      "Testing CureMD's flagship Avalon Electronic Health Record (EHR) iOS mobile application on iPhone and iPad, alongside enterprise healthcare workflows and RESTful APIs.",
    bullets: [
      "Performing end-to-end manual, functional, and exploratory testing on the Avalon EHR iOS application distributed through TestFlight on physical Apple devices.",
      "Validating critical clinical mobile workflows: patient charts, appointment scheduling, electronic prescriptions (e-Rx), and clinical documentation.",
      "Verifying iOS-specific features: Face ID biometric authentication, camera document capture, push notification delivery, and offline-to-online network synchronization.",
      "Validating backend RESTful APIs using Postman to verify HTTP status codes, request schemas, authentication tokens, and edge-case error responses.",
      "Reporting well-documented defect tickets in Jira with detailed reproduction steps, device logs, and screen recordings to facilitate quick developer resolution.",
      "Collaborating closely with development and product teams during sprint cycles to re-test and verify bug fixes prior to production releases.",
    ],
  },
  {
    period: "Sep to Dec 2025",
    location: "Lahore",
    role: "MERN Stack Developer Intern",
    company: "10Pearls Pakistan",
    summary:
      "Built a full-stack app with 5+ modules and 10+ REST endpoints. Reduced bugs by 30% in an agile team.",
    bullets: [
      "Developed full-stack features using Node.js, Express, MongoDB, and React under senior engineering mentorship.",
      "Reduced defect counts by 30% through systematic debugging, unit testing, and rigorous peer code reviews.",
      "Gained firsthand software development lifecycle experience that now informs deep, edge-case focused QA testing.",
    ],
  },
  {
    period: "Aug to Sep 2025",
    location: "Lahore",
    role: "Next.js Developer Intern",
    company: "Devsinn Technologies",
    summary:
      "Built responsive pages for 4+ client projects and shipped UI improvements to production.",
    bullets: [
      "Engineered mobile-first responsive interfaces with Next.js and Tailwind CSS for multi-device compatibility.",
      "Tested UI across different screen sizes, browsers, and network throttle profiles to eliminate layout shifts and client errors.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 px-5 sm:px-8 bg-white border-y border-slate-200">
      <div className="max-w-4xl mx-auto">
        {/* Section Header — 1:1 match with Mobile.pdf */}
        <div className="mb-10">
          <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
            EXPERIENCE
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Where I have learned
          </h2>
        </div>

        {/* Experience List — matches Mobile.pdf clean typography + divider lines */}
        <div className="divide-y divide-slate-200">
          {experiences.map((exp, idx) => (
            <div key={idx} className="py-8 first:pt-0 last:pb-0">
              {/* Period & Location + Badge */}
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium mb-1.5">
                <span>{exp.period} · {exp.location}</span>
                {exp.isCurrent && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Current Role
                  </span>
                )}
                {exp.projectFocus && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">
                    <Smartphone className="w-3 h-3 text-blue-600" />
                    {exp.projectFocus}
                  </span>
                )}
              </div>

              {/* Role */}
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {exp.role}
              </h3>

              {/* Company — Blue text 1:1 like Mobile.pdf */}
              <p className="text-blue-600 font-bold text-base sm:text-lg mt-0.5 mb-3">
                {exp.company}
              </p>

              {/* Summary */}
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                {exp.summary}
              </p>

              {/* Detailed Bullet Points */}
              <ul className="space-y-2 pt-1">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
