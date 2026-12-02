"use client";

import { useState } from "react";

// The shape of the props this component receives from page.tsx
interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  // Each card has its own state, so every card starts as "not enrolled"
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Label for the Copy Code button (my additional feature)
  const [copyLabel, setCopyLabel] = useState("Copy Code");

  // Enroll if not enrolled, drop if already enrolled
  function handleEnrollClick() {
    setIsEnrolled(!isEnrolled);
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
      className={`flex flex-col rounded-2xl border p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg ${
        isEnrolled
          ? "border-teal-600 bg-teal-50/60 ring-1 ring-teal-600"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-teal-100/70 px-2.5 py-1 font-mono text-sm font-semibold text-teal-800">
          {code}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {units} {units === 1 ? "unit" : "units"}
        </span>
      </div>

      <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-900">
        {title}
      </h2>

      <p className="mt-2 flex items-center gap-2 text-sm">
        <span
          className={`h-2 w-2 rounded-full ${isEnrolled ? "bg-teal-600" : "bg-slate-300"}`}
        />
        <span className={isEnrolled ? "font-medium text-teal-700" : "text-slate-500"}>
          {isEnrolled ? "Enrolled" : "Not enrolled"}
        </span>
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <button
          type="button"
          onClick={handleEnrollClick}
          aria-pressed={isEnrolled}
          className={`w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            isEnrolled
              ? "border border-teal-700 bg-white text-teal-800 hover:bg-teal-50"
              : "bg-teal-800 text-white hover:bg-teal-900"
          }`}
        >
          {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
        </button>

        <button
          type="button"
          onClick={handleCopyClick}
          aria-live="polite"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {copyLabel === "Copied!" ? (
            // Check-mark icon
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 text-teal-700" aria-hidden="true">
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
