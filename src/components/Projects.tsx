"use client";

import React, { useState } from "react";
import {
  FileSpreadsheet,
  Bug,
  ChevronDown,
  ChevronUp,
  X,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Github,
} from "lucide-react";

export default function Projects() {
  const [activeModal, setActiveModal] = useState<"test-cases" | "bug-report" | null>(null);
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  // Real, authentic QA test cases for Avalon EHR iOS & Healthcare workflows
  const sampleTestCases = [
    {
      id: "TC-AV-01",
      scenario: "Avalon iOS: Verify Biometric Authentication (Face ID / Touch ID) on app re-entry",
      module: "Auth / Mobile Security",
      steps: "1. Log into Avalon iOS with provider credentials\n2. Background the app for 30 seconds\n3. Re-open app and trigger Face ID prompt",
      expected: "Face ID prompt appears; successful biometric match decrypts secure keychain token and restores provider schedule",
      actual: "Prompt displayed; session restored without re-entering password",
      status: "PASS",
    },
    {
      id: "TC-AV-02",
      scenario: "Avalon iOS: Verify offline patient vitals entry and automatic queue synchronization on reconnect",
      module: "Clinical Vitals / Sync",
      steps: "1. Turn on Airplane Mode\n2. Add BP & Pulse for Patient #1042\n3. Turn Airplane Mode off",
      expected: "Vitals saved locally in SQLite/CoreData queue; automatically synched via POST /api/v1/vitals with 200 OK once online",
      actual: "Local indicator displayed, synched within 3 seconds of connection restore",
      status: "PASS",
    },
    {
      id: "TC-AV-03",
      scenario: "Avalon iOS: Verify prevention of double-booking same doctor slot on simultaneous mobile requests",
      module: "Scheduling / Concurrency",
      steps: "1. Open Dr. Ahmad's 10:30 AM slot on two test iPhones\n2. Tap 'Confirm Appointment' simultaneously on both devices",
      expected: "First device receives 200 OK; second device receives 409 Conflict ('Slot reserved by another provider')",
      actual: "Both devices returned 200 OK, creating overlapping appointment records (Defect DEF-104)",
      status: "FAIL",
    },
    {
      id: "TC-AV-04",
      scenario: "Avalon iOS: Boundary test for pediatric dosage calculator (Max Daily Dosage Limit)",
      module: "e-Prescribing (e-Rx)",
      steps: "1. Select Amoxicillin 250mg\n2. Input quantity exceeding recommended daily limit (e.g. 5000mg)\n3. Tap 'Authorize Rx'",
      expected: "Clinical alert modal displayed: 'Dosage exceeds safe pediatric threshold'; confirmation required before submission",
      actual: "Alert displayed with warning banner and confirmation modal",
      status: "PASS",
    },
    {
      id: "TC-AV-05",
      scenario: "HIPAA / Security: Verify automatic session lock after 15 minutes of inactivity",
      module: "Compliance / HIPAA",
      steps: "1. Leave Avalon iOS app idle on Patient Chart screen for 15 minutes\n2. Attempt interaction",
      expected: "Screen obscured by security privacy overlay; PIN or biometric re-authentication mandatory",
      actual: "Screen locked with privacy blur; biometric prompt displayed",
      status: "PASS",
    },
  ];

  return (
    <section id="work" className="py-16 sm:py-24 px-5 sm:px-8 max-w-4xl mx-auto">
      {/* Section Header — 1:1 match with Mobile.pdf */}
      <div className="mb-10">
        <p className="text-blue-600 font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">
          WORK
        </p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          QA samples and projects
        </h2>
      </div>

      <div className="space-y-6">
        {/* ─── SAMPLE 01: [Sample test cases] — Dashed border card from Mobile.pdf ─── */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 transition-all duration-200 shadow-2xs group">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2">
              <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                SAMPLE 01
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                [Sample test cases]
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Structured test suite covering iOS mobile EHR flows (Avalon) and web clinical scheduling: biometric authentication, offline synchronization, boundary checks, and HIPAA compliance.
              </p>
            </div>
            <button
              onClick={() => setActiveModal("test-cases")}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white font-semibold text-sm transition-all shrink-0 cursor-pointer border border-blue-200"
            >
              <FileSpreadsheet className="w-4 h-4" />
              View Test Sheet
            </button>
          </div>
        </div>

        {/* ─── SAMPLE 02: [Sample bug report] — Dashed border card from Mobile.pdf ─── */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 transition-all duration-200 shadow-2xs group">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2">
              <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                SAMPLE 02
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                [Sample bug report]
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Actionable, Jira-formatted defect report documenting steps to reproduce, actual vs expected results, environment logs, and severity triage.
              </p>
            </div>
            <button
              onClick={() => setActiveModal("bug-report")}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-600 hover:text-white font-semibold text-sm transition-all shrink-0 cursor-pointer border border-red-200"
            >
              <Bug className="w-4 h-4" />
              View Bug Report
            </button>
          </div>
        </div>

        {/* ─── PROJECT 01: ClinicOS — 1:1 match with Mobile.pdf ─── */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200">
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
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                ASP.NET Core
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                Next.js
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                C#
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                SQL Server
              </span>
            </div>
            <span className="text-xs text-blue-600 font-medium">
              QA Tested & Developed
            </span>
          </div>
        </div>

        {/* ─── PROJECT 02: CyberSentinel — 1:1 match with Mobile.pdf ─── */}
        <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200">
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
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                FastAPI
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                Flutter
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                Python
              </span>
            </div>
            <span className="text-xs text-blue-600 font-medium">
              API Testing & Anomaly Verification
            </span>
          </div>
        </div>

        {/* More Projects Section (Collapsible) */}
        {showMoreProjects && (
          <div className="space-y-6 pt-2">
            {/* Drafidox */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                PROJECT
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 mb-2">
                Drafidox
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                Redesigned and rebuilt the frontend of a 20+ tool SaaS platform (OCR, PDF to Word, Image to Text, File Compressor) with Next.js, handling async API error states.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">Next.js</span>
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">TypeScript</span>
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">Tailwind CSS</span>
              </div>
            </div>

            {/* Eclore */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-blue-600 font-bold text-xs tracking-wider uppercase">
                PROJECT
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 mb-2">
                Eclore
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-4">
                Production luxury streetwear e-commerce platform with Next.js 15, COD checkout flow, mobile-first responsive testing, and search index optimization.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">Next.js 15</span>
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">TypeScript</span>
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700">E-Commerce</span>
              </div>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <div className="text-center pt-2">
          <button
            onClick={() => setShowMoreProjects(!showMoreProjects)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors py-2 px-4 rounded-xl hover:bg-slate-100 cursor-pointer"
          >
            {showMoreProjects ? (
              <>
                Show less projects <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Show more projects <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* ─── MODAL 01: Test Case Sheet Viewer ─── */}
      {activeModal === "test-cases" && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                  QA Artifact Sample
                </span>
                <h4 className="text-lg font-bold text-slate-900">
                  Avalon EHR iOS & Clinical Scheduling Suite
                </h4>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Test Sheet Summary Cards */}
            <div className="p-6 border-b border-slate-100 bg-white grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-slate-500 font-medium">Total Cases</p>
                <p className="text-base font-bold text-slate-900">5 Cases</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-emerald-700 font-medium">Passed</p>
                <p className="text-base font-bold text-emerald-800">4 Passed</p>
              </div>
              <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                <p className="text-red-700 font-medium">Defects Found</p>
                <p className="text-base font-bold text-red-800">1 Defect</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-blue-700 font-medium">Author</p>
                <p className="text-xs font-bold text-blue-900 truncate">Hammad Ur Rehman</p>
              </div>
            </div>

            {/* Test Cases Table / List */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs">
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

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 transition cursor-pointer"
              >
                Close Sheet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL 02: Bug Report Viewer (Jira Style) ─── */}
      {activeModal === "bug-report" && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-mono font-bold text-xs">
                  DEF-104
                </span>
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Bug Report
                </span>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bug Content */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm">
              <div>
                <h4 className="text-lg font-bold text-slate-900 leading-snug">
                  [Avalon-iOS] Concurrent appointment slot booking allowed during network latency window without server lock
                </h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-100 text-red-800">
                    Severity: High (Data Integrity)
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    Priority: High
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    Reporter: Hammad Ur Rehman
                  </span>
                </div>
              </div>

              {/* Environment Info */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <p><strong>Environment:</strong> CureMD Avalon iOS (Build 2.8.4 via TestFlight)</p>
                <p><strong>Device:</strong> iPhone 15 Pro (iOS 18.1) & iPad Air 5th Gen (iPadOS 18.1)</p>
                <p><strong>Module:</strong> /api/v1/appointments & Mobile Scheduling Controller</p>
              </div>

              {/* Steps to Reproduce */}
              <div>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">
                  Steps to Reproduce
                </h5>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <li>Log into Avalon iOS app on two separate devices as Clinic Staff.</li>
                  <li>Open Dr. Ahmad&apos;s daily schedule for 10:30 AM slot on both devices simultaneously.</li>
                  <li>Tap &apos;Confirm Appointment&apos; simultaneously on both devices within a 500ms window.</li>
                </ol>
              </div>

              {/* Expected vs Actual */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                  <p className="font-bold text-blue-900 mb-1">Expected Behavior</p>
                  <p className="text-blue-800 leading-relaxed">
                    The second transaction should fail with HTTP 409 Conflict: &quot;Slot already booked by another user&quot; and refresh the calendar.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                  <p className="font-bold text-red-900 mb-1">Actual Behavior</p>
                  <p className="text-red-800 leading-relaxed">
                    Both mobile requests return HTTP 200 OK. Database records duplicate overlapping appointments for the same doctor and slot.
                  </p>
                </div>
              </div>

              {/* API Evidence */}
              <div>
                <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-1.5">
                  Network & API Log
                </h5>
                <pre className="font-mono text-xs bg-slate-900 text-slate-200 p-3 rounded-xl overflow-x-auto">
{`POST /api/v1/appointments/book
Headers: { "Authorization": "Bearer eyJhbGciOi...", "X-Client": "Avalon-iOS/2.8.4" }
Payload: { "doctorId": 42, "slotTime": "2026-11-10T10:30:00Z", "patientId": 108 }
Response: 200 OK (Expected: 409 Conflict - Missing optimistic row-lock validation)`}
                </pre>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 transition cursor-pointer"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
