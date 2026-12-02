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
      className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md ${
        isEnrolled ? "border-teal-700 ring-1 ring-teal-700" : "border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-teal-50 px-2.5 py-1 font-mono text-sm font-semibold text-teal-800">
          {code}
        </span>
        {isEnrolled && (
          <span className="text-xs font-medium uppercase tracking-wide text-teal-700">
            Enrolled
          </span>
        )}
      </div>

      <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-900">
        {title}
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        {units} {units === 1 ? "unit" : "units"}
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <button
          type="button"
          onClick={handleEnrollClick}
          aria-pressed={isEnrolled}
          className={`w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            isEnrolled
              ? "border border-teal-700 bg-teal-50 text-teal-800 hover:bg-teal-100"
              : "bg-teal-800 text-white hover:bg-teal-900"
          }`}
        >
          {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
        </button>

        <button
          type="button"
          onClick={handleCopyClick}
          aria-live="polite"
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {copyLabel}
        </button>
      </div>
    </article>
  );
}
