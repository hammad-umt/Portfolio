"use client";

import React from "react";
import { CheckCircle2, FileSpreadsheet, Bug, Network, Smartphone, ShieldCheck } from "lucide-react";

const skillCards = [
  {
    title: "Manual & iOS App Testing",
    description:
      "Exploring features step by step, checking normal and unusual inputs. Actively testing CureMD's Avalon EHR iOS application on physical iPhone & iPad devices via TestFlight.",
    icon: Smartphone,
    bullets: ["Avalon EHR iOS App QA", "Exploratory & boundary testing", "Gesture, orientation & offline flows"],
  },
  {
    title: "Test cases",
    description:
      "Clear steps, expected results and pass or fail notes with full requirements coverage across clinical, scheduling, and billing flows.",
    icon: FileSpreadsheet,
    bullets: ["Preconditions & execution steps", "Pass / Fail acceptance criteria", "Traceability to user stories"],
  },
  {
    title: "Bug reports",
    description:
      "Steps to reproduce, actual vs expected result, screenshots, and device console logs. Prioritizing defect triage in Jira.",
    icon: Bug,
    bullets: ["Reproducible step-by-step logs", "Severity & priority categorization", "Fast turnaround re-testing"],
  },
  {
    title: "API testing",
    description:
      "Sending requests and checking responses with Postman and Swagger to ensure backend services return valid JSON and status codes.",
    icon: Network,
    bullets: ["Status codes (200, 401, 403, 409, 500)", "Header, auth & payload validation", "Schema contract verification"],
  },
];

const techPills = [
  "Postman",
  "Swagger",
  "REST APIs",
  "Avalon EHR iOS",
  "TestFlight",
  "Jira",
  "Git & GitHub",
  "SQL Server",
  "MongoDB",
  "JavaScript",
  "C#",
  "Python",
  "ASP.NET Core",
  "Next.js",
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 px-5 sm:px-8 max-w-4xl mx-auto">
      {/* Section Header — 1:1 match with Mobile.pdf */}
      <div className="mb-10">
        <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
          SKILLS
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          What I can do for your team
        </h2>
      </div>

      {/* 4 Feature Cards — 1:1 match with Mobile.pdf */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-10">
        {skillCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-2.5">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {card.title}
                </h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                {card.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {card.bullets.map((b) => (
                  <span
                    key={b}
                    className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Technology & Tools Pills — 1:1 match with Mobile.pdf */}
      <div className="pt-4 border-t border-slate-200">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3.5">
          Tools & Technologies
        </p>
        <div className="flex flex-wrap gap-2">
          {techPills.map((pill) => (
            <span
              key={pill}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all cursor-default select-none shadow-2xs"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
