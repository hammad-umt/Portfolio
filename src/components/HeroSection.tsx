"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, FileText, CheckCircle2, Smartphone, Bug, ExternalLink, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-5 sm:px-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column (Hero Content) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Current Role Badge — no 2mos, highlights Avalon EHR iOS */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs sm:text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>
              Associate Software QA Engineer @ <strong>CureMD</strong> · Avalon EHR iOS
            </span>
          </div>

          {/* Kicker — 1:1 match with Mobile.pdf */}
          <div>
            <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">
              ASSOCIATE SOFTWARE QA ENGINEER · LAHORE
            </p>
            {/* Main Headline — 1:1 match with Mobile.pdf */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.14]">
              Hi, I am Hammad. I help make software work the way it should.
            </h1>
          </div>

          {/* Subheading — 1:1 match with Mobile.pdf */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
            Software Engineering graduate, starting my career in quality assurance. I write test cases, report bugs clearly and check APIs.
          </p>

          {/* CTAs — 1:1 match with Mobile.pdf */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={scrollToWork}
              className="bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-all shadow-sm text-center cursor-pointer flex items-center justify-center gap-2"
            >
              View my work
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href="/resume/Hammad-Ur-Rehman-Resume.pdf"
              download="Hammad-Ur-Rehman-Resume.pdf"
              className="bg-white hover:bg-slate-900 hover:text-white border-2 border-slate-900 text-slate-900 font-semibold px-7 py-3.5 rounded-xl text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Download résumé
            </a>
          </div>

          {/* Concrete QA Focus Tags (Human & Real, not AI fluff) */}
          <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 font-medium border-t border-slate-200">
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <Smartphone className="w-3.5 h-3.5 text-blue-600" />
              Avalon EHR iOS App QA
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              Manual & Exploratory Testing
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              Postman API Validation
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-800">
              <Bug className="w-3.5 h-3.5 text-blue-600" />
              Jira Defect Lifecycle
            </span>
          </div>
        </div>

        {/* Right Column (Profile Card with Real Role Info) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[320px] sm:max-w-[340px]">
            <div className="relative rounded-2xl bg-white border border-slate-200 p-3 shadow-md">
              <div className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-slate-100">
                <Image
                  src="/MyImage.png"
                  alt="Hammad Ur Rehman - Associate Software QA Engineer at CureMD"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 340px"
                />
              </div>

              {/* Status Card Footer */}
              <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Associate Software QA Engineer
                  </p>
                  <p className="text-[11px] text-blue-600 font-semibold">
                    CureMD · Avalon EHR iOS Testing
                  </p>
                </div>
                <a
                  href="https://www.linkedin.com/in/hammad-ur-rehman-b36b8229b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                  title="View LinkedIn Profile"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
