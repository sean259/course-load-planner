"use client";

import { useEffect, useRef, useState } from "react";
import type { Course } from "@/components/CoursePlanner";

interface MyLoadPanelProps {
  open: boolean;
  onClose: () => void;
  courses: Course[]; // every course in the curriculum
  enrolledCodes: string[]; // codes of the courses I enrolled in
  onDrop: (code: string) => void;
  onClear: () => void;
}

const yearNames: Record<number, string> = { 3: "Third Year", 4: "Fourth Year" };
const semesterNames: Record<number, string> = { 1: "First Semester", 2: "Second Semester" };

// Slide-in panel that lists the courses I am enrolled in ("My Load")
export default function MyLoadPanel({ open, onClose, courses, enrolledCodes, onDrop, onClear }: MyLoadPanelProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy codes");

  // While open: focus the close button, stop the page behind from scrolling, close on Escape
  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const myCourses = courses.filter((course) => enrolledCodes.includes(course.code));
  const totalUnits = myCourses.reduce((sum, course) => sum + course.units, 0);
  const totalLec = myCourses.reduce((sum, course) => sum + course.lec, 0);
  const totalLab = myCourses.reduce((sum, course) => sum + course.lab, 0);

  // Group my courses by year + semester (in curriculum order)
  const terms: { key: string; year: number; semester: number }[] = [];
  for (const course of courses) {
    const key = `${course.year}-${course.semester}`;
    if (!terms.some((term) => term.key === key)) {
      terms.push({ key, year: course.year, semester: course.semester });
    }
  }

  async function handleCopyCodes() {
    try {
      await navigator.clipboard.writeText(myCourses.map((course) => course.code).join(", "));
      setCopyLabel("Copied!");
    } catch (error) {
      console.warn("Could not copy the course codes:", error);
      setCopyLabel("Copy failed");
    }
    setTimeout(() => setCopyLabel("Copy codes"), 1500);
  }

  return (
    <div inert={!open} className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      {/* Dark blurred backdrop: click it to close */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-stone-950/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="my-load-title"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#fbfaf7] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-[#042f2e] px-6 pb-6 pt-6 text-white">
          <div aria-hidden="true" className="aurora-blob aurora-1 !opacity-40" />
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">Your semester</p>
              <h2 id="my-load-title" className="mt-1 font-display text-4xl tracking-tight">
                My <span className="italic text-amber-200">Load</span>
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close My Load"
              className="rounded-full bg-white/10 p-2 text-white ring-1 ring-white/20 transition hover:rotate-90 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-amber-200"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <dl className="relative mt-6 grid grid-cols-3 gap-2">
            {[
              { label: "Courses", value: myCourses.length },
              { label: "Units", value: totalUnits },
              { label: "Lec / Lab", value: `${totalLec} / ${totalLab}` },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/10 px-3 py-2.5 ring-1 ring-white/15">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-teal-100">{stat.label}</dt>
                <dd key={String(stat.value)} className="bump mt-0.5 text-2xl font-semibold tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Course list */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {myCourses.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="float flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-800 ring-1 ring-teal-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-8 w-8" aria-hidden="true">
                  <path d="M4 19.5V5a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="mt-5 font-display text-2xl text-stone-900">Your load is empty</p>
              <p className="mt-1 max-w-xs text-sm text-stone-600">
                Press <strong className="text-stone-800">Enroll Now</strong> on any course and it will appear here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-7">
              {terms.map((term) => {
                const termCourses = courses.filter((c) => c.year === term.year && c.semester === term.semester);
                const mine = myCourses.filter((c) => c.year === term.year && c.semester === term.semester);
                if (mine.length === 0) return null;
                const termUnits = termCourses.reduce((sum, c) => sum + c.units, 0);
                const myUnits = mine.reduce((sum, c) => sum + c.units, 0);

                return (
                  <section key={term.key}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-stone-900">
                        {yearNames[term.year]} · {semesterNames[term.semester]}
                      </h3>
                      <span className="text-xs text-stone-600 tabular-nums">
                        {myUnits} of {termUnits} units
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-200">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-700 to-emerald-500 transition-[width] duration-500"
                        style={{ width: `${(myUnits / termUnits) * 100}%` }}
                      />
                    </div>

                    <ul className="mt-3 flex flex-col gap-2">
                      {mine.map((course) => (
                        <li
                          key={course.code}
                          className="load-row group flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-sm"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-xs font-semibold text-teal-800">{course.code}</p>
                            <p className="truncate text-sm font-medium text-stone-900">{course.title}</p>
                          </div>
                          <span className="shrink-0 text-sm font-semibold tabular-nums text-stone-700">
                            {course.units} {course.units === 1 ? "unit" : "units"}
                          </span>
                          <button
                            type="button"
                            onClick={() => onDrop(course.code)}
                            aria-label={`Drop ${course.code}`}
                            className="shrink-0 rounded-full p-1.5 text-stone-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-teal-700"
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
                              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                            </svg>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer actions */}
        {myCourses.length > 0 && (
          <div className="flex gap-2 border-t border-stone-200 bg-white px-6 py-4">
            <button
              type="button"
              onClick={handleCopyCodes}
              className="flex-1 rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 active:scale-[0.98]"
            >
              {copyLabel}
            </button>
            <button
              type="button"
              onClick={onClear}
              className="flex-1 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.98]"
            >
              Clear all
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
