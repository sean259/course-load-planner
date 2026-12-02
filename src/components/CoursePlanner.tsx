"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import CircuitBackground from "@/components/CircuitBackground";

// The data for one course (used by page.tsx and by the search/sort logic)
export interface Course {
  id: number;
  code: string;
  title: string;
  lec: number;
  lab: number;
  units: number;
  prerequisites: string[];
  year: number;
  semester: number;
}

type SortOption = "default" | "code" | "title" | "units-desc" | "units-asc";

// ---------- Shared "planner" information that the cards can read ----------

interface PlannerContextValue {
  query: string;
  isVisible: (code: string) => boolean;
  getOrder: (code: string) => number;
  countVisible: (year: number, semester: number) => number;
  setEnrolled: (code: string, units: number, enrolled: boolean) => void;
}

// Default values: a CourseCard still works even outside of <CoursePlanner>
const PlannerContext = createContext<PlannerContextValue>({
  query: "",
  isVisible: () => true,
  getOrder: () => 0,
  countVisible: () => 1,
  setEnrolled: () => {},
});

export function usePlanner() {
  return useContext(PlannerContext);
}

// Highlights the part of the text that matches the search box
export function Highlight({ text }: { text: string }) {
  const { query } = usePlanner();
  const search = query.trim().toLowerCase();
  const index = search === "" ? -1 : text.toLowerCase().indexOf(search);

  if (index === -1) {
    return <>{text}</>;
  }

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded bg-amber-200 px-0.5 text-slate-900">
        {text.slice(index, index + search.length)}
      </mark>
      {text.slice(index + search.length)}
    </>
  );
}

// Compare two courses for the chosen sort option
function compareCourses(a: Course, b: Course, sortBy: SortOption) {
  if (sortBy === "code") return a.code.localeCompare(b.code);
  if (sortBy === "title") return a.title.localeCompare(b.title);
  if (sortBy === "units-desc") return b.units - a.units;
  if (sortBy === "units-asc") return a.units - b.units;
  return a.id - b.id; // "default" = curriculum order
}

// ---------- Small button-group control (All / 3rd Year / 4th Year ...) ----------

interface SegmentedProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

function Segmented({ label, options, value, onChange }: SegmentedProps) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-xl bg-slate-100 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-teal-700 ${
            value === option.value
              ? "bg-white text-teal-800 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// ---------- The planner: hero, search/filter/sort toolbar, and the course sections ----------

interface CoursePlannerProps {
  courses: Course[];
  children: ReactNode;
}

export default function CoursePlanner({ courses, children }: CoursePlannerProps) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [semester, setSemester] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [enrolled, setEnrolledCourses] = useState<Record<string, number>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  // Press "/" anywhere to jump to the search box
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const typing = event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // 1. Search + filter: which courses should be shown?
  const search = query.trim().toLowerCase();
  const visibleCourses = courses.filter((course) => {
    const matchesYear = year === "all" || course.year === Number(year);
    const matchesSemester = semester === "all" || course.semester === Number(semester);
    const matchesSearch =
      search === "" ||
      course.code.toLowerCase().includes(search) ||
      course.title.toLowerCase().includes(search) ||
      course.prerequisites.some((p) => p.toLowerCase().includes(search));
    return matchesYear && matchesSemester && matchesSearch;
  });
  const visibleCodes = new Set(visibleCourses.map((course) => course.code));

  // 2. Sort: give every course a position number (used with CSS "order")
  const sortedCourses = [...courses].sort((a, b) => compareCourses(a, b, sortBy));
  const orderByCode = new Map(sortedCourses.map((course, index) => [course.code, index]));

  // 3. Enrollment summary (cards report to us when they are enrolled or dropped)
  const enrolledCount = Object.keys(enrolled).length;
  const enrolledUnits = Object.values(enrolled).reduce((sum, units) => sum + units, 0);
  const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

  const filtersActive = search !== "" || year !== "all" || semester !== "all";

  function clearFilters() {
    setQuery("");
    setYear("all");
    setSemester("all");
  }

  const plannerValue: PlannerContextValue = {
    query,
    isVisible: (code) => visibleCodes.has(code),
    getOrder: (code) => orderByCode.get(code) ?? 0,
    countVisible: (y, s) =>
      visibleCourses.filter((course) => course.year === y && course.semester === s).length,
    setEnrolled: (code, units, isEnrolled) => {
      setEnrolledCourses((previous) => {
        const next = { ...previous };
        if (isEnrolled) {
          next[code] = units;
        } else {
          delete next[code];
        }
        return next;
      });
    },
  };

  // Spotlight effect: remember where the mouse is inside the card it is hovering
  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".course-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  const stats = [
    { label: "Courses", value: courses.length },
    { label: "Total units", value: totalUnits },
    { label: "Enrolled", value: enrolledCount },
    { label: "Enrolled units", value: enrolledUnits },
  ];

  return (
    <PlannerContext.Provider value={plannerValue}>
      {/* Hero banner */}
      <header className="hero-enter relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-800 px-6 py-8 text-white shadow-xl shadow-teal-900/20 sm:px-10 sm:py-10">
        <CircuitBackground />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-200">
              BS Computer Engineering · Curriculum
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Plan your course load
            </h1>
            <p className="mt-3 max-w-xl text-base text-teal-50">
              Search, sort and enroll in your Third and Fourth Year courses.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`min-w-28 rounded-2xl px-4 py-3 ring-1 backdrop-blur-sm ${
                  index >= 2 ? "bg-emerald-400/15 ring-emerald-300/40" : "bg-white/10 ring-white/20"
                }`}
              >
                <dt className="text-xs font-medium text-teal-50">{stat.label}</dt>
                {/* key={value} replays the "bump" animation whenever the number changes */}
                <dd key={stat.value} className="bump mt-0.5 text-2xl font-bold tabular-nums">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Toolbar: search, filters and sorting */}
      <div className="toolbar-enter relative z-20 mb-8 lg:sticky lg:top-20 rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-sm backdrop-blur sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setQuery("");
              }}
              placeholder="Search by code, title or pre-requisite…"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-10 text-sm text-slate-900 placeholder:text-slate-500 transition focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-600/15"
            />
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-slate-300 bg-slate-50 px-1.5 font-mono text-xs text-slate-600 sm:block">
              /
            </kbd>
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <Segmented
              label="Year level"
              value={year}
              onChange={setYear}
              options={[
                { value: "all", label: "All years" },
                { value: "3", label: "3rd Year" },
                { value: "4", label: "4th Year" },
              ]}
            />
            <Segmented
              label="Semester"
              value={semester}
              onChange={setSemester}
              options={[
                { value: "all", label: "Both sems" },
                { value: "1", label: "1st Sem" },
                { value: "2", label: "2nd Sem" },
              ]}
            />
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <span className="sr-only sm:not-sr-only">Sort</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as SortOption)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-600/15"
              >
                <option value="default">Curriculum order</option>
                <option value="code">Code (A–Z)</option>
                <option value="title">Title (A–Z)</option>
                <option value="units-desc">Units (high → low)</option>
                <option value="units-asc">Units (low → high)</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-sm text-slate-600" aria-live="polite">
          <span>
            Showing <strong className="text-slate-900">{visibleCourses.length}</strong> of {courses.length} courses
          </span>
          {filtersActive && (
            <button type="button" onClick={clearFilters} className="font-medium text-teal-700 hover:text-teal-900 hover:underline">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Nothing matches the search */}
      {visibleCourses.length === 0 && (
        <div className="pop-in mb-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-lg font-semibold text-slate-900">No courses found</p>
          <p className="mt-1 text-slate-600">Try a different code, title or pre-requisite.</p>
          <button type="button" onClick={clearFilters} className="mt-4 rounded-lg bg-teal-800 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-900">
            Clear filters
          </button>
        </div>
      )}

      {/* The term sections and course cards (created in page.tsx) */}
      <div onPointerMove={handlePointerMove} className="flex flex-col gap-8">
        {children}
      </div>
    </PlannerContext.Provider>
  );
}
