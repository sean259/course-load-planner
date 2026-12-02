"use client";

import { useState, type ReactNode } from "react";
import { usePlanner } from "@/components/CoursePlanner";

interface TermSectionProps {
  year: number;
  semester: number;
  courseCount: number;
  units: number;
  lec: number;
  lab: number;
  index: number;
  children: ReactNode;
}

// One collapsible group of courses, e.g. "Third Year · First Semester"
export default function TermSection({ year, semester, courseCount, units, lec, lab, index, children }: TermSectionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const { countVisible, enrolledUnitsIn } = usePlanner();
  const visibleCount = countVisible(year, semester);
  const myUnits = enrolledUnitsIn(year, semester);

  const yearLabel = year === 3 ? "Third Year" : "Fourth Year";
  const semesterLabel = semester === 1 ? "First Semester" : "Second Semester";

  return (
    // Hidden (not removed) when nothing matches, so the cards keep their enrollment state
    <section
      hidden={visibleCount === 0}
      className="section-enter"
      style={{ animationDelay: `${1.65 + index * 0.12}s` }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="group flex w-full flex-col gap-4 border-b border-stone-300/70 pb-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 sm:flex-row sm:items-end sm:justify-between"
      >
        <span>
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
            <span className="h-px w-6 bg-teal-700/60 transition-all duration-500 group-hover:w-10" />
            {yearLabel}
          </span>
          <span className="mt-2 block font-display text-4xl tracking-tight text-stone-900 sm:text-5xl">
            {semesterLabel}
          </span>
        </span>

        <span className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-stone-600">
          {visibleCount !== courseCount && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
              {visibleCount} of {courseCount} shown
            </span>
          )}
          <span className="tabular-nums">
            {courseCount} courses · <strong className="font-semibold text-stone-900">{units} units</strong> · {lec} lec / {lab} lab
          </span>

          {/* How much of this semester I have enrolled in */}
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-24 overflow-hidden rounded-full bg-stone-200">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-teal-700 to-emerald-500 transition-[width] duration-700 ease-out"
                style={{ width: `${(myUnits / units) * 100}%` }}
              />
            </span>
            <span className="text-xs tabular-nums text-stone-600">{myUnits}/{units} enrolled</span>
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-600 transition group-hover:border-teal-600 group-hover:text-teal-700">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`}
            >
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </button>

      {/* Smooth open/close: the row height animates between 0fr and 1fr */}
      <div
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className={`min-h-0 ${isOpen ? "" : "overflow-clip"}`}>
          <div className="grid grid-cols-1 gap-5 pb-4 pt-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
