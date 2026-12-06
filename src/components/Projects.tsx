"use client";

import React, { useEffect, useState } from "react";
import {
  FileSpreadsheet,
  Bug,
  Network,
  ChevronDown,
  ChevronUp,
  X,
  ExternalLink,
  Github,
} from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const sampleTestCases = [
  {
    id: "TC-EHR-01",
    scenario: "iOS EHR: Verify Biometric Authentication (Face ID / Touch ID) on app re-entry",
    module: "Auth / Mobile Security",
    steps:
      "1. Log into the EHR iOS app with provider credentials\n2. Background the app for 30 seconds\n3. Re-open app and trigger Face ID prompt",
    expected:
      "Face ID prompt appears; successful biometric match decrypts secure keychain token and restores provider schedule",
    actual: "Prompt displayed; session restored without re-entering password",
    status: "PASS",
  },
  {
    id: "TC-EHR-02",
    scenario: "iOS EHR: Verify offline patient vitals entry and automatic queue synchronization on reconnect",
    module: "Clinical Vitals / Sync",
    steps:
      "1. Turn on Airplane Mode\n2. Add BP & Pulse for Patient #1042\n3. Turn Airplane Mode off",
    expected:
      "Vitals saved locally in CoreData queue; automatically synced via POST /api/v1/vitals with 200 OK once online",
    actual: "Local indicator displayed, synced within 3 seconds of connection restore",
    status: "PASS",
  },
  {
    id: "TC-EHR-03",
    scenario: "iOS EHR: Verify prevention of double-booking same doctor slot on simultaneous mobile requests",
    module: "Scheduling / Concurrency",
    steps:
      "1. Open Dr. Ahmad's 10:30 AM slot on two test iPhones\n2. Tap 'Confirm Appointment' simultaneously on both devices",
    expected:
      "First device receives 200 OK; second device receives 409 Conflict ('Slot reserved by another provider')",
    actual: "Both devices returned 200 OK, creating overlapping appointment records (Bug #AB-104)",
    status: "FAIL",
  },
  {
    id: "TC-EHR-04",
    scenario: "iOS EHR: Boundary test for pediatric dosage calculator (Max Daily Dosage Limit)",
    module: "e-Prescribing (e-Rx)",
    steps:
      "1. Select Amoxicillin 250mg\n2. Input quantity exceeding recommended daily limit (e.g. 5000mg)\n3. Tap 'Authorize Rx'",
    expected:
      "Clinical alert modal displayed: 'Dosage exceeds safe pediatric threshold'; confirmation required before submission",
    actual: "Alert displayed with warning banner and confirmation modal",
    status: "PASS",
  },
  {
    id: "TC-EHR-05",
    scenario: "HIPAA / Security: Verify automatic session lock after 15 minutes of inactivity",
    module: "Compliance / HIPAA",
    steps:
      "1. Leave EHR iOS app idle on Patient Chart screen for 15 minutes\n2. Attempt interaction",
    expected:
      "Screen obscured by security privacy overlay; PIN or biometric re-authentication mandatory",
    actual: "Screen locked with privacy blur; biometric prompt displayed",
    status: "PASS",
  },
];

const apiTestChecks = [
  {
    id: "API-01",
    method: "POST",
    endpoint: "/api/v1/auth/login",
    title: "Valid provider login returns JWT & role claims",
    expectedStatus: "200 OK",
    assertions: [
      "Response time < 400ms",
      "Body contains valid `accessToken` and `role`",
      "Password hash is excluded from payload",
    ],
    status: "PASS",
  },
  {
    id: "API-02",
    method: "GET",
    endpoint: "/api/v1/doctor/prescriptions/402",
    title: "RBAC guard blocks Receptionist token from clinical notes",
    expectedStatus: "403 Forbidden",
    assertions: [
      "Status code equals 403",
      "Error schema contains `code: FORBIDDEN_ROLE`",
      "No PHI fields leaked in response body",
    ],
    status: "PASS",
  },
  {
    id: "API-03",
    method: "POST",
    endpoint: "/api/v1/appointments/book",
    title: "Concurrent slot reservation rejects duplicate booking",
    expectedStatus: "409 Conflict",
    assertions: [
      "Second parallel request returns 409 Conflict",
      "Unique constraint prevents duplicate DB row",
    ],
    actualNote: "Returned 200 OK on parallel request — logged as Bug #AB-104 in Azure DevOps",
    status: "FAIL",
  },
  {
    id: "API-04",
    method: "POST",
    endpoint: "/api/v1/vitals",
    title: "Negative boundary payload validation (systolic BP < 0)",
    expectedStatus: "400 Bad Request",
    assertions: [
      "Status code equals 400",
      "Validation error points to `systolic` field",
    ],
    status: "PASS",
  },
];

const moreProjects = [
  {
    title: "Drafidox",
    description:
      "Redesigned and rebuilt the frontend of a 20+ tool SaaS platform (OCR, PDF to Word, Image to Text, File Compressor) with Next.js, handling async API error states.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://drafidox.com/",
  },
  {
    title: "Eclore",
    description:
      "Production luxury streetwear e-commerce platform with Next.js 15, COD checkout flow, mobile-first responsive testing, and search index optimization.",
    tech: ["Next.js 15", "TypeScript", "E-Commerce"],
    liveUrl: "https://www.ecloraofficial.store/",
  },
  {
    title: "Umazing",
    description:
      "Mobile-first storefront UI for a mobile accessories brand with reusable product cards, stock-status indicators, and category filtering across 15+ SKUs.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://www.umazing.shop/",
  },
  {
    title: "Inkwell",
    description:
      "Full-stack notes tracking application with end-to-end CRUD using Node.js, Express.js, and MongoDB, secured with JWT authentication and bcrypt.",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT"],
    liveUrl: "https://inkwellnotesapp.vercel.app/",
  },
  {
    title: "Job Tracker API",
    description:
      "Task management REST API built with ASP.NET Core, EF Core, and SQL Server using Repository Pattern, JWT authentication, and role-based access control.",
    tech: ["ASP.NET Core", "EF Core", "SQL Server", "JWT"],
    githubUrl: "https://github.com/hammad-umt/job-tracker-api",
  },
];

type ModalType = "test-cases" | "bug-report" | "api-suite" | null;

export default function Projects() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  useEffect(() => {
    if (!activeModal) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModal]);

  return (
    <section id="work" className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="mb-8 sm:mb-10">
        <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
          WORK
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          QA samples and projects
        </h2>
      </div>

      <div className="space-y-6">
        {/* SAMPLE 01 */}
        <AnimateOnScroll>
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 hover:-translate-y-0.5 transition-all duration-200 shadow-2xs group">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                  SAMPLE 01 · TEST CASES
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  EHR iOS &amp; Clinical Scheduling Test Cases
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                  Structured test suite covering iOS mobile EHR flows and clinical scheduling: biometric authentication, offline synchronization, boundary checks, and HIPAA compliance.
                </p>
              </div>
              <button
                onClick={() => setActiveModal("test-cases")}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white active:scale-[0.98] font-semibold text-sm transition-all shrink-0 cursor-pointer border border-blue-200"
              >
                <FileSpreadsheet className="w-4 h-4" />
                View Test Sheet
              </button>
            </div>
          </div>
        </AnimateOnScroll>

        {/* SAMPLE 02 */}
        <AnimateOnScroll delay={60}>
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 hover:-translate-y-0.5 transition-all duration-200 shadow-2xs group">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                  SAMPLE 02 · AZURE DEVOPS BUG WORK ITEM
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  Concurrent Slot-Booking Bug Report
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                  Actionable Azure Boards bug report documenting steps to reproduce, actual vs expected results, API request logs, and severity/priority triage.
                </p>
              </div>
              <button
                onClick={() => setActiveModal("bug-report")}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-600 hover:text-white active:scale-[0.98] font-semibold text-sm transition-all shrink-0 cursor-pointer border border-red-200"
              >
                <Bug className="w-4 h-4" />
                View Bug Report
              </button>
            </div>
          </div>
        </AnimateOnScroll>

        {/* SAMPLE 03 */}
        <AnimateOnScroll delay={100}>
          <div className="p-5 sm:p-7 rounded-2xl bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 hover:-translate-y-0.5 transition-all duration-200 shadow-2xs group">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                  SAMPLE 03 · POSTMAN COLLECTION
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  REST API Validation &amp; Security Checks
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                  Endpoint verification scenarios covering JWT authentication, role-based access control (403), boundary payload validation (400), and concurrency locking (409).
                </p>
              </div>
              <button
                onClick={() => setActiveModal("api-suite")}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white active:scale-[0.98] font-semibold text-sm transition-all shrink-0 cursor-pointer border border-emerald-200"
              >
                <Network className="w-4 h-4" />
                View API Checks
              </button>
            </div>
          </div>
        </AnimateOnScroll>

        {/* PROJECT 01: ClinicOS */}
        <AnimateOnScroll delay={140}>
          <div className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
              PROJECT
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 mb-2">
              ClinicOS
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
              Clinic management system with Admin, Doctor and Receptionist roles. Implements role-based permissions, patient records, and real-time appointment scheduling.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                {["ASP.NET Core", "Next.js", "C#", "SQL Server"].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="text-xs text-blue-600 font-medium">
                QA Tested &amp; Developed
              </span>
            </div>
          </div>
        </AnimateOnScroll>

        {/* PROJECT 02: CyberSentinel */}
        <AnimateOnScroll delay={180}>
          <div className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
              PROJECT
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 mb-2">
              CyberSentinel
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
              AI-powered cybersecurity monitoring with a FastAPI backend and Flutter app. Implements intrusion detection models on network telemetry logs.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                {["FastAPI", "Flutter", "Python"].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <span className="text-xs text-blue-600 font-medium">
                API Testing &amp; Anomaly Verification
              </span>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Collapsible Additional Projects */}
        {showMoreProjects && (
          <div className="space-y-6 pt-1 animate-slide-down">
            {moreProjects.map((project) => (
              <div
                key={project.title}
                className="p-5 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                      PROJECT
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 mb-2">
                      {project.title}
                    </h3>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors shrink-0"
                    >
                      Live Site
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors shrink-0"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Repository
                    </a>
                  )}
                </div>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Toggle Button */}
        <div className="text-center pt-2">
          <button
            onClick={() => setShowMoreProjects((prev) => !prev)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors py-2 px-4 rounded-xl hover:bg-slate-100 cursor-pointer"
          >
            {showMoreProjects ? (
              <>
                Show less projects <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Show more projects ({moreProjects.length}) <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* MODAL 01: Test Case Sheet Viewer */}
      {activeModal === "test-cases" && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-test-cases-title"
        >
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90dvh] flex flex-col animate-scale-in">
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                  QA Artifact Sample
                </span>
                <h4 id="modal-test-cases-title" className="text-base sm:text-lg font-bold text-slate-900">
                  EHR iOS &amp; Clinical Scheduling Test Cases
                </h4>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 border-b border-slate-100 bg-white grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-slate-500 font-medium">Total Cases</p>
                <p className="text-base font-bold text-slate-900">5 Cases</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-emerald-700 font-medium">Passed</p>
                <p className="text-base font-bold text-emerald-800">4 Passed</p>
              </div>
              <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                <p className="text-red-700 font-medium">Bugs Logged</p>
                <p className="text-base font-bold text-red-800">1 Bug</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-blue-700 font-medium">Author</p>
                <p className="text-xs font-bold text-blue-900 truncate">Hammad Ur Rehman</p>
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
              {sampleTestCases.map((tc) => (
                <div
                  key={tc.id}
                  className={`p-4 rounded-xl border ${
                    tc.status === "FAIL"
                      ? "bg-red-50/40 border-red-200"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                        {tc.id}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {tc.module}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                        tc.status === "PASS"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {tc.status}
                    </span>
                  </div>
                  <p className="font-semibold text-slate-900 text-sm mb-2">
                    {tc.scenario}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-600 text-xs">
                    <div>
                      <span className="font-bold text-slate-800 block mb-0.5">Test Steps:</span>
                      <pre className="whitespace-pre-line font-sans text-slate-600 bg-slate-50 p-2 rounded border border-slate-200">
                        {tc.steps}
                      </pre>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 block mb-0.5">Expected Result:</span>
                      <p className="text-slate-600 bg-slate-50 p-2 rounded border border-slate-200 mb-2">
                        {tc.expected}
                      </p>
                      <span className="font-bold text-slate-800 block mb-0.5">Actual Result:</span>
                      <p
                        className={`p-2 rounded border ${
                          tc.status === "FAIL"
                            ? "bg-red-100/60 text-red-900 border-red-200 font-medium"
                            : "bg-slate-50 text-slate-600 border-slate-200"
                        }`}
                      >
                        {tc.actual}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Sheet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 02: Azure DevOps Bug Work Item Viewer */}
      {activeModal === "bug-report" && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-bug-report-title"
        >
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90dvh] flex flex-col animate-scale-in">
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-mono font-bold text-xs">
                  Bug #AB-104
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Azure DevOps Work Item
                </span>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-sm">
              <div>
                <h4 id="modal-bug-report-title" className="text-lg font-bold text-slate-900 leading-snug">
                  [EHR-iOS] Concurrent appointment slot booking allowed during network latency window without server lock
                </h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                    State: Active
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-100 text-red-800">
                    Severity: 2 - High
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    Priority: 1
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    Created By: Hammad Ur Rehman
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <p>
                  <strong>Area Path:</strong> EHR-Mobile\Scheduling
                </p>
                <p>
                  <strong>System Info:</strong> Healthcare EHR iOS App (Build 2.8.4 via TestFlight) · iPhone 15 Pro (iOS 18.1) &amp; iPad Air (iPadOS 18.1)
                </p>
                <p>
                  <strong>Endpoint:</strong> /api/v1/appointments/book
                </p>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">
                  Repro Steps
                </h5>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <li>Log into the EHR iOS app on two separate devices as Clinic Staff.</li>
                  <li>Open Dr. Ahmad&apos;s daily schedule for 10:30 AM slot on both devices simultaneously.</li>
                  <li>Tap &apos;Confirm Appointment&apos; simultaneously on both devices within a 500ms window.</li>
                </ol>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                  <p className="font-bold text-blue-900 mb-1">Expected Result</p>
                  <p className="text-blue-800 leading-relaxed">
                    The second transaction fails with HTTP 409 Conflict: &quot;Slot already booked by another user&quot; and refreshes the calendar.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                  <p className="font-bold text-red-900 mb-1">Actual Result</p>
                  <p className="text-red-800 leading-relaxed">
                    Both mobile requests return HTTP 200 OK. Database records duplicate overlapping appointments for the same doctor and slot.
                  </p>
                </div>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-1.5">
                  Network &amp; API Log
                </h5>
                <pre className="font-mono text-xs bg-slate-900 text-slate-200 p-3 rounded-xl overflow-x-auto">
{`POST /api/v1/appointments/book
Headers: { "Authorization": "Bearer eyJhbGciOi...", "X-Client": "EHR-iOS/2.8.4" }
Payload: { "doctorId": 42, "slotTime": "2026-11-10T10:30:00Z", "patientId": 108 }
Response: 200 OK (Expected: 409 Conflict - Missing optimistic row-lock validation)`}
                </pre>
              </div>
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 03: Postman REST API Validation Suite */}
      {activeModal === "api-suite" && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-api-suite-title"
        >
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90dvh] flex flex-col animate-scale-in">
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                  Postman Collection Sample
                </span>
                <h4 id="modal-api-suite-title" className="text-base sm:text-lg font-bold text-slate-900">
                  REST API Validation &amp; Security Checks
                </h4>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
              {apiTestChecks.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 sm:p-4 rounded-xl border ${
                    item.status === "FAIL"
                      ? "bg-red-50/40 border-red-200"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span className="font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded shrink-0">
                        {item.method}
                      </span>
                      <code className="font-mono font-semibold text-slate-800 break-all sm:break-normal">
                        {item.endpoint}
                      </code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        Expected: {item.expectedStatus}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                          item.status === "PASS"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                  <p className="font-semibold text-slate-900 text-sm mb-2">
                    {item.title}
                  </p>
                  <ul className="space-y-1 text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    {item.assertions.map((assertion) => (
                      <li key={assertion} className="font-mono text-[11px]">
                        ✓ {assertion}
                      </li>
                    ))}
                  </ul>
                  {item.actualNote && (
                    <p className="mt-2 p-2 rounded bg-red-100/70 border border-red-200 text-red-900 font-medium">
                      {item.actualNote}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Close Suite
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
