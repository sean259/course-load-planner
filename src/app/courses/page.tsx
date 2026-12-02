import CourseCard from "@/components/CourseCard";

// Server Component: no "use client" here.
// The CIT-U Computer Engineering courses, each with a unique id.
const courses = [
  { id: 1, code: "CPE331", title: "Data and Digital Communications", units: 3 },
  { id: 2, code: "CPE361", title: "Logic Circuits and Design", units: 4 },
  { id: 3, code: "CPE363", title: "Software Design", units: 4 },
  { id: 4, code: "CPE381", title: "Computer Engineering Drafting and Design", units: 1 },
  { id: 5, code: "CPEPE361/SD", title: "Software Development 1", units: 3 },
  { id: 6, code: "CPE330", title: "Operating Systems for CPE", units: 3 },
  { id: 7, code: "CPE336", title: "CPE Laws and Professional Practice", units: 2 },
];

// Add up the units of all the courses offered
const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

export default function CoursesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Gradient banner: dark teal colors keep white text easy to read */}
      <header className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-800 px-6 py-8 text-white shadow-lg sm:mb-10 sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-400/30 to-transparent blur-2xl"
        />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-200">
              Course Registration
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Plan your semester
            </h1>
            <p className="mt-3 max-w-xl text-base text-teal-50">
              Enroll in or drop the Computer Engineering courses you want to take.
            </p>
          </div>

          <dl className="flex gap-3">
            <div className="min-w-24 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20">
              <dt className="text-xs font-medium text-teal-50">Courses</dt>
              <dd className="mt-0.5 text-2xl font-bold">{courses.length}</dd>
            </div>
            <div className="min-w-24 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/20">
              <dt className="text-xs font-medium text-teal-50">Total units</dt>
              <dd className="mt-0.5 text-2xl font-bold">{totalUnits}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="course-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            code={course.code}
            title={course.title}
            units={course.units}
          />
        ))}
      </section>
    </main>
  );
}
