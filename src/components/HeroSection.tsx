"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowDown,
  FileText,
  CheckCircle2,
  Smartphone,
  Bug,
  Linkedin,
  Github,
  ShieldCheck,
} from "lucide-react";

export default function HeroSection() {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="md:col-span-7 space-y-5 sm:space-y-6 min-w-0">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs sm:text-sm font-medium animate-fade-up max-w-full"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="truncate">
              Associate Software QA Engineer @ <strong>CureMD</strong>
            </span>
          </div>

          <div
            className="animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2.5 sm:mb-3">
              ASSOCIATE SOFTWARE QA ENGINEER · LAHORE
            </p>
            <h1 className="text-[1.85rem] sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Hi, I am Hammad. I help make software work the way it should.
            </h1>
          </div>

          <p
            className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            Software Engineering graduate working in quality assurance at CureMD. I write test cases, log actionable bugs in Azure DevOps, and validate REST APIs.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-3 pt-1 sm:pt-2 animate-fade-up"
            style={{ animationDelay: "220ms" }}
          >
            <button
              onClick={scrollToWork}
              className="group w-full sm:w-auto bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold px-6 sm:px-7 py-3.5 rounded-xl text-sm transition-all shadow-sm hover:shadow-md text-center cursor-pointer flex items-center justify-center gap-2"
            >
              View my work
              <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <a
              href="/resume/Hammad-Ur-Rehman-Resume.pdf"
              download="Hammad-Ur-Rehman-Resume.pdf"
              className="w-full sm:w-auto bg-white hover:bg-slate-900 hover:text-white active:scale-[0.98] border-2 border-slate-900 text-slate-900 font-semibold px-6 sm:px-7 py-3.5 rounded-xl text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Download résumé
            </a>
          </div>

          <div
            className="pt-3 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs text-slate-600 font-medium border-t border-slate-200 animate-fade-up"
            style={{ animationDelay: "280ms" }}
          >
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <Smartphone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              iOS &amp; Web EHR QA
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Manual &amp; Exploratory Testing
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Postman API Validation
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <Bug className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Azure DevOps Bug Tracking
            </span>
          </div>
        </div>

        {/* Right Column */}
        <div
          className="md:col-span-5 flex justify-center md:justify-end animate-fade-up"
          style={{ animationDelay: "140ms" }}
        >
          <div className="relative w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[340px]">
            <div className="relative rounded-2xl bg-white border border-slate-200 p-3 shadow-md hover:shadow-lg transition-all duration-300 md:hover:-translate-y-1">
              <div className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-slate-100">
                <Image
                  src="/MyImage.png"
                  alt="Hammad Ur Rehman - Associate Software QA Engineer at CureMD"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 320px, 340px"
                />
              </div>

              <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    Associate Software QA Engineer
                  </p>
                  <p className="text-[11px] text-blue-600 font-semibold truncate">
                    CureMD · Lahore, Pakistan
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href="https://github.com/hammad-umt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700 transition-colors"
                    aria-label="GitHub Profile"
                    title="GitHub Profile"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/hammad-ur-rehman-b36b8229b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
