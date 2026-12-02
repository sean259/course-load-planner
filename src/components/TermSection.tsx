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
  const { countVisible } = usePlanner();
  const visibleCount = countVisible(year, semester);

  const yearLabel = year === 3 ? "Third Year" : "Fourth Year";
  const semesterLabel = semester === 1 ? "First Semester" : "Second Semester";

  return (
    // Hidden (not removed) when nothing matches, so the cards keep their enrollment state
    <section
      hidden={visibleCount === 0}
      className="section-enter"
      style={{ animationDelay: `${1.6 + index * 0.12}s` }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="group flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-sm transition hover:border-teal-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <span className="flex items-center gap-3">
          <span className="rounded-lg bg-gradient-to-br from-teal-800 to-emerald-700 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
            {yearLabel}
          </span>
          <span className="text-lg font-semibold text-slate-900">{semesterLabel}</span>
        </span>

        <span className="flex items-center gap-3 text-sm text-slate-600">
          {visibleCount !== courseCount && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
              {visibleCount} of {courseCount} shown
            </span>
          )}
          <span>
            <strong className="text-teal-800">{units}</strong> units · {lec} lec · {lab} lab
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
            className={`h-5 w-5 text-slate-500 transition-transform duration-300 group-hover:text-teal-700 ${isOpen ? "rotate-180" : ""}`}
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {/* Smooth open/close: the row height animates between 0fr and 1fr */}
      <div
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="-mx-3 overflow-hidden px-3">
          <div className="grid grid-cols-1 gap-5 pb-3 pt-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
