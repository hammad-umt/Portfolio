"use client";

import Image from "next/image";
import React from "react";
import {
  ArrowDown, FileText, CheckCircle2, Smartphone,
  ShieldCheck, Bug, ExternalLink,
} from "lucide-react";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function HeroSection() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* ── left ── */}
          <div className="lg:col-span-7 space-y-7">

            {/* status pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Associate Software QA Engineer · <strong>CureMD</strong>
            </div>

            {/* headline */}
            <div className="space-y-3">
              <p className="text-blue-600 text-xs font-bold tracking-widest uppercase">
                ASSOCIATE SOFTWARE QA ENGINEER · LAHORE, PK
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Hi, I&apos;m Hammad.{" "}
                <span className="text-blue-600">
                  I make software work the way it should.
                </span>
              </h1>
            </div>

            {/* sub-text */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-lg">
              Software Engineering graduate, now fully focused on quality assurance.
              I write precise test cases, file detailed bug reports, and validate APIs — currently testing CureMD&apos;s{" "}
              <span className="font-semibold text-slate-800">Avalon EHR iOS app</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => scrollTo("work")}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors shadow-sm"
              >
                View my work
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href="/resume/Hammad-Ur-Rehman-Resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-colors"
              >
                <FileText className="w-4 h-4" />
                Download résumé
              </a>
            </div>

            {/* tag row */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 border-t border-slate-200 text-xs font-medium text-slate-700">
              <span className="flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-blue-600" />
                Avalon EHR iOS QA
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                Manual &amp; Exploratory Testing
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                Postman API Validation
              </span>
              <span className="flex items-center gap-1.5">
                <Bug className="w-3.5 h-3.5 text-blue-600" />
                Jira Defect Lifecycle
              </span>
            </div>
          </div>

          {/* ── right: profile card ── */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-xs">
              <div className="rounded-2xl bg-white border border-slate-200 p-3 shadow-md">
                {/* photo */}
                <div className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-slate-100">
                  <Image
                    src="/MyImage.png"
                    alt="Hammad Ur Rehman — Associate Software QA Engineer at CureMD"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 90vw, 320px"
                  />
                </div>

                {/* footer strip */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1 py-0.5">
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-tight">
                      Associate Software QA Engineer
                    </p>
                    <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
                      CureMD · Avalon EHR iOS
                    </p>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/hammad-ur-rehman-b36b8229b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn Profile"
                    className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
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
