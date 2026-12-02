"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Aurora from "@/components/Aurora";
import CountUp from "@/components/CountUp";
import MyLoadPanel from "@/components/MyLoadPanel";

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
  enrolledUnitsIn: (year: number, semester: number) => number;
  setEnrolled: (code: string, isEnrolled: boolean, drop: () => void) => void;
}

// Default values: a CourseCard still works even outside of <CoursePlanner>
const PlannerContext = createContext<PlannerContextValue>({
  query: "",
  isVisible: () => true,
  getOrder: () => 0,
  countVisible: () => 1,
  enrolledUnitsIn: () => 0,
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
      <mark className="rounded bg-amber-200 px-0.5 text-stone-900">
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

function unitText(units: number) {
  return `${units} ${units === 1 ? "unit" : "units"}`;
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
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-stone-100 p-1 ring-1 ring-stone-200/80">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-teal-700 ${
            value === option.value
              ? "bg-stone-900 text-white shadow-md shadow-stone-900/20"
              : "text-stone-600 hover:text-stone-900"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// ---------- The planner: hero, toolbar, course sections, My Load ----------

interface CoursePlannerProps {
  courses: Course[];
  children: ReactNode;
}

export default function CoursePlanner({ courses, children }: CoursePlannerProps) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [semester, setSemester] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  // code -> a function that drops that card (the card gives it to us when you enroll)
  const [enrolled, setEnrolledCourses] = useState<Record<string, () => void>>({});
  const [isLoadOpen, setIsLoadOpen] = useState(false);
  const [toast, setToast] = useState({ id: 0, message: "" });
  const searchRef = useRef<HTMLInputElement>(null);

  const closeLoad = useCallback(() => setIsLoadOpen(false), []);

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

  // Small pop-up message at the bottom of the screen.
  // A new id replays the CSS animation, which fades the message in and back out.
  function showToast(message: string) {
    setToast((previous) => ({ id: previous.id + 1, message }));
  }

  function findCourse(code: string) {
    return courses.find((course) => course.code === code);
  }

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

  // 3. My Load: the courses I am enrolled in
  const enrolledCodes = Object.keys(enrolled);
  const myCourses = courses.filter((course) => enrolledCodes.includes(course.code));
  const enrolledUnits = myCourses.reduce((sum, course) => sum + course.units, 0);
  const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

  const filtersActive = search !== "" || year !== "all" || semester !== "all";

  function clearFilters() {
    setQuery("");
    setYear("all");
    setSemester("all");
  }

  // Drop one course from the My Load panel
  function dropFromLoad(code: string) {
    enrolled[code]?.(); // tells that card to switch back to "Enroll Now"
    setEnrolledCourses((previous) => {
      const next = { ...previous };
      delete next[code];
      return next;
    });
    showToast(`Dropped ${code} · −${unitText(findCourse(code)?.units ?? 0)}`);
  }

  // Drop every course
  function clearLoad() {
    Object.values(enrolled).forEach((drop) => drop());
    setEnrolledCourses({});
    showToast("Your load has been cleared");
  }

  const plannerValue: PlannerContextValue = {
    query,
    isVisible: (code) => visibleCodes.has(code),
    getOrder: (code) => orderByCode.get(code) ?? 0,
    countVisible: (y, s) =>
      visibleCourses.filter((course) => course.year === y && course.semester === s).length,
    enrolledUnitsIn: (y, s) =>
      myCourses
        .filter((course) => course.year === y && course.semester === s)
        .reduce((sum, course) => sum + course.units, 0),
    setEnrolled: (code, isEnrolled, drop) => {
      setEnrolledCourses((previous) => {
        const next = { ...previous };
        if (isEnrolled) {
          next[code] = drop;
        } else {
          delete next[code];
        }
        return next;
      });
      const units = unitText(findCourse(code)?.units ?? 0);
      showToast(isEnrolled ? `Enrolled in ${code} · +${units}` : `Dropped ${code} · −${units}`);
    },
  };

  // Card hover effects: spotlight + 3D tilt follow the mouse
  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".course-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty("--ry", `${(x / rect.width - 0.5) * 6}deg`);
    card.style.setProperty("--rx", `${(0.5 - y / rect.height) * 6}deg`);
  }

  const stats = [
    { label: "Courses offered", value: courses.length, delay: 1500, accent: false },
    { label: "Curriculum units", value: totalUnits, delay: 1600, accent: false },
    { label: "Enrolled", value: myCourses.length, delay: 0, accent: true },
    { label: "Units in my load", value: enrolledUnits, delay: 0, accent: true },
  ];

  return (
    <PlannerContext.Provider value={plannerValue}>
      {/* ---------- Hero ---------- */}
      <header className="hero-enter relative mb-8 overflow-hidden rounded-[2rem] bg-[#042f2e] px-6 py-10 text-white shadow-2xl shadow-teal-950/25 sm:px-10 sm:py-14 lg:px-14">
        <Aurora />
        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-teal-50 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 dot-pulse" />
              CIT-U · BS Computer Engineering
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
              Build a semester <br className="hidden sm:block" />
              that <span className="text-shimmer italic">fits you.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-teal-50/90 sm:text-lg">
              Explore the Third and Fourth Year curriculum, compare units and prerequisites at a
              glance, and shape a course load that works for you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#courses"
                className="btn-sheen relative overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 shadow-lg shadow-black/20 transition hover:-translate-y-0.5"
              >
                Browse courses
              </a>
              <button
                type="button"
                onClick={() => setIsLoadOpen(true)}
                className="rounded-full px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                View my load ({myCourses.length})
              </button>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3 lg:col-span-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl px-5 py-4 ring-1 backdrop-blur-md transition hover:-translate-y-0.5 ${
                  stat.accent ? "bg-emerald-300/10 ring-emerald-200/30" : "bg-white/[0.07] ring-white/15"
                }`}
              >
                <dt className="text-xs font-medium text-teal-50/90">{stat.label}</dt>
                <dd className="mt-1 font-display text-4xl tabular-nums">
                  <CountUp value={stat.value} delay={stat.delay} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* ---------- Toolbar: search, filters and sorting ---------- */}
      <div
        id="courses"
        className="toolbar-enter relative z-20 mb-10 scroll-mt-24 rounded-3xl border border-stone-200/80 bg-white/80 p-3 shadow-[0_8px_30px_-12px_rgb(28_25_23/0.15)] backdrop-blur-xl sm:p-4 lg:sticky lg:top-20"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500">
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
              placeholder="Search by course code, title, or prerequisite"
              className="w-full rounded-full border border-stone-300 bg-white py-2.5 pl-10 pr-12 text-sm text-stone-900 placeholder:text-stone-500 transition focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-600/15"
            />
            <kbd className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-stone-300 bg-stone-50 px-1.5 font-mono text-xs text-stone-600 sm:block">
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
                { value: "all", label: "Both" },
                { value: "1", label: "1st Sem" },
                { value: "2", label: "2nd Sem" },
              ]}
            />
            <label className="flex items-center gap-2 text-sm text-stone-600">
              <span className="sr-only">Sort courses</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as SortOption)}
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-600/15"
              >
                <option value="default">Sort: Curriculum order</option>
                <option value="code">Sort: Course code (A–Z)</option>
                <option value="title">Sort: Title (A–Z)</option>
                <option value="units-desc">Sort: Units (high to low)</option>
                <option value="units-asc">Sort: Units (low to high)</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between px-2 text-sm text-stone-600" aria-live="polite">
          <span>
            Showing <strong className="text-stone-900">{visibleCourses.length}</strong> of {courses.length} courses
          </span>
          {filtersActive && (
            <button type="button" onClick={clearFilters} className="font-medium text-teal-700 underline-offset-4 hover:text-teal-900 hover:underline">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Nothing matches the search */}
      {visibleCourses.length === 0 && (
        <div className="pop-in mb-10 block rounded-3xl border border-dashed border-stone-300 bg-white/70 px-6 py-14 text-center">
          <p className="font-display text-3xl text-stone-900">Nothing matches “{query.trim() || "your filters"}”</p>
          <p className="mt-2 text-stone-600">Try a course code like CPE361, a title, or a prerequisite.</p>
          <button type="button" onClick={clearFilters} className="mt-6 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800">
            Clear filters
          </button>
        </div>
      )}

      {/* ---------- Term sections and course cards (created in page.tsx) ---------- */}
      <div onPointerMove={handlePointerMove} className="flex flex-col gap-14">
        {children}
      </div>

      {/* ---------- Floating "My Load" button ---------- */}
      <button
        type="button"
        onClick={() => setIsLoadOpen(true)}
        className="fab-enter fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-stone-900 py-2.5 pl-4 pr-2.5 text-sm font-semibold text-white shadow-2xl shadow-stone-900/30 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-stone-800 sm:bottom-8 sm:right-8"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5 text-emerald-300" aria-hidden="true">
          <path d="M4 19.5V5a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        My Load
        <span
          key={enrolledUnits}
          className="bump rounded-full bg-gradient-to-r from-emerald-300 to-amber-200 px-2.5 py-1 text-xs font-bold text-stone-900 tabular-nums"
        >
          {myCourses.length} · {unitText(enrolledUnits)}
        </span>
      </button>

      {/* ---------- Toast message ---------- */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-24 left-1/2 z-40 -translate-x-1/2 sm:bottom-8 sm:left-8 sm:translate-x-0">
        {toast.id > 0 && (
          <p
            key={toast.id}
            className="toast flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-sm font-medium text-stone-900 shadow-xl shadow-stone-900/15 ring-1 ring-stone-200"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-700 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="h-3 w-3" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {toast.message}
          </p>
        )}
      </div>

      <MyLoadPanel
        open={isLoadOpen}
        onClose={closeLoad}
        courses={courses}
        enrolledCodes={enrolledCodes}
        onDrop={dropFromLoad}
        onClear={clearLoad}
      />
    </PlannerContext.Provider>
  );
}
