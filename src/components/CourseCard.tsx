"use client";

import { useState } from "react";
import { Highlight, usePlanner } from "@/components/CoursePlanner";

// The shape of the props this component receives from page.tsx
interface CourseCardProps {
  code: string;
  title: string;
  units: number;
  lec?: number;
  lab?: number;
  prerequisites?: string[];
}

export default function CourseCard({ code, title, units, lec = 0, lab = 0, prerequisites = [] }: CourseCardProps) {
  // Each card has its own state, so every card starts as "not enrolled"
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Label for the Copy Code button (my additional feature)
  const [copyLabel, setCopyLabel] = useState("Copy Code");

  // Search, sort and the enrolled-units summary come from <CoursePlanner>
  const planner = usePlanner();

  // Enroll if not enrolled, drop if already enrolled
  function handleEnrollClick() {
    setIsEnrolled(!isEnrolled);
    planner.setEnrolled(code, units, !isEnrolled); // update the summary at the top
  }

  // Copy the course code to the clipboard, show feedback, then reset the label
  async function handleCopyClick() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyLabel("Copied!");
    } catch (error) {
      console.warn("Could not copy the course code:", error);
      setCopyLabel("Copy failed");
    }

    setTimeout(() => {
      setCopyLabel("Copy Code");
    }, 1500);
  }

  return (
    <article
      hidden={!planner.isVisible(code)}
      style={{ order: planner.getOrder(code) }}
      className={`course-card relative flex flex-col overflow-hidden rounded-2xl border p-6 pt-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 ${
        isEnrolled
          ? "border-teal-600 bg-gradient-to-b from-teal-50 to-white ring-1 ring-teal-600"
          : "border-slate-200 bg-white"
      }`}
    >
      {/* Gradient accent strip (it shimmers while the course is enrolled) */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-teal-700 via-teal-500 to-emerald-400 ${isEnrolled ? "accent-flow" : ""}`}
      />
      {/* A light sweeps across the card at the moment you enroll */}
      {isEnrolled && <span aria-hidden="true" className="card-shine" />}

      <div className="flex items-start justify-between gap-3">
        <span className="break-all rounded-md bg-gradient-to-r from-teal-50 to-emerald-50 px-2.5 py-1 font-mono text-sm font-semibold text-teal-900 ring-1 ring-teal-200">
          <Highlight text={code} />
        </span>
        <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {units} {units === 1 ? "unit" : "units"}
        </span>
      </div>

      <h2 className="mt-4 text-balance text-lg font-semibold leading-snug text-slate-900">
        <Highlight text={title} />
      </h2>

      <p className="mt-1 text-sm text-slate-600">
        {lec} lec · {lab} lab
      </p>

      <p className="mt-3 text-xs text-slate-600">
        <span className="font-semibold uppercase tracking-wide text-slate-700">Pre-req: </span>
        {prerequisites.length > 0 ? <Highlight text={prerequisites.join(", ")} /> : "None"}
      </p>

      <p className="mt-3 flex items-center gap-2 text-sm">
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${isEnrolled ? "dot-pulse bg-teal-600" : "bg-slate-400"}`}
        />
        {/* key={...} replays the pop animation each time the status changes */}
        <span key={String(isEnrolled)} className={`pop-in ${isEnrolled ? "font-semibold text-teal-800" : "text-slate-600"}`}>
          {isEnrolled ? "Enrolled" : "Not enrolled"}
        </span>
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <button
          type="button"
          onClick={handleEnrollClick}
          aria-pressed={isEnrolled}
          className={`w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            isEnrolled
              ? "border border-teal-700 bg-white text-teal-800 hover:bg-teal-50"
              : "bg-gradient-to-r from-teal-800 to-emerald-700 text-white shadow-sm hover:from-teal-900 hover:to-emerald-800 hover:shadow-md"
          }`}
        >
          {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
        </button>

        <button
          type="button"
          onClick={handleCopyClick}
          aria-live="polite"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {copyLabel === "Copied!" ? (
            // Check-mark icon
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="pop-in h-4 w-4 text-teal-700" aria-hidden="true">
              <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            // Clipboard icon
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
          )}
          {copyLabel}
        </button>
      </div>
    </article>
  );
}
