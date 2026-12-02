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

  // Search, sort and "My Load" come from <CoursePlanner>
  const planner = usePlanner();

  // Enroll if not enrolled, drop if already enrolled
  function handleEnrollClick() {
    setIsEnrolled(!isEnrolled);
    // Tell "My Load" about it, and give it a way to drop this card later
    planner.setEnrolled(code, !isEnrolled, () => setIsEnrolled(false));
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
      className={`course-card relative flex flex-col overflow-hidden rounded-3xl border p-6 ${
        isEnrolled
          ? "is-enrolled border-teal-600/50 bg-gradient-to-b from-teal-50 via-white to-white"
          : "border-stone-200/90 bg-white"
      }`}
    >
      {/* Effects shown at the moment you enroll: a ring burst and a light sweep */}
      {isEnrolled && <span aria-hidden="true" className="enroll-ring" />}
      {isEnrolled && <span aria-hidden="true" className="card-shine" />}

      <div className="flex items-start justify-between gap-3">
        <span className="break-all rounded-full bg-teal-50 px-3 py-1 font-mono text-xs font-semibold tracking-wide text-teal-900 ring-1 ring-teal-200/80">
          <Highlight text={code} />
        </span>
        <span className="flex shrink-0 items-baseline gap-1 text-stone-900">
          <span className="font-display text-4xl leading-none">{units}</span>
          <span className="text-xs font-medium text-stone-600">{units === 1 ? "unit" : "units"}</span>
        </span>
      </div>

      <h3 className="mt-5 text-balance text-lg font-semibold leading-snug tracking-tight text-stone-900">
        <Highlight text={title} />
      </h3>

      <div className="mt-3 flex gap-2 text-xs font-medium text-stone-700">
        <span className="rounded-md bg-stone-100 px-2 py-1">{lec} Lec</span>
        <span className="rounded-md bg-stone-100 px-2 py-1">{lab} Lab</span>
      </div>

      <div className="mt-5 border-t border-dashed border-stone-200 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-stone-600">Prerequisites</p>
        <p className="mt-1 text-sm text-stone-700">
          {prerequisites.length > 0 ? <Highlight text={prerequisites.join(", ")} /> : "None"}
        </p>
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm">
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${isEnrolled ? "dot-pulse bg-teal-600" : "bg-stone-300"}`}
        />
        {/* key={...} replays the pop animation each time the status changes */}
        <span key={String(isEnrolled)} className={`pop-in ${isEnrolled ? "font-semibold text-teal-800" : "text-stone-600"}`}>
          {isEnrolled ? "Enrolled" : "Not enrolled"}
        </span>
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <button
          type="button"
          onClick={handleEnrollClick}
          aria-pressed={isEnrolled}
          className={`btn-sheen relative w-full overflow-hidden rounded-full px-4 py-3 text-sm font-semibold transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            isEnrolled
              ? "border border-teal-700 bg-white text-teal-800 hover:bg-teal-50"
              : "bg-gradient-to-r from-teal-900 to-teal-700 text-white shadow-lg shadow-teal-900/20 hover:shadow-xl hover:shadow-teal-900/30"
          }`}
        >
          {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
        </button>

        <button
          type="button"
          onClick={handleCopyClick}
          aria-live="polite"
          className="flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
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
