import CourseCard from "@/components/CourseCard";

// Server Component: no "use client" here.
// The four CIT-U Computer Engineering courses, each with a unique id.
const courses = [
  { id: 1, code: "CPE331", title: "Data and Digital Communications", units: 3 },
  { id: 2, code: "CPE361", title: "Logic Circuits and Design", units: 4 },
  { id: 3, code: "CPE363", title: "Software Design", units: 4 },
  { id: 4, code: "CPE381", title: "Computer Engineering Drafting and Design", units: 1 },
];

// Add up the units of all the courses offered (3 + 4 + 4 + 1 = 12)
const totalUnits = courses.reduce((sum, course) => sum + course.units, 0);

export default function CoursesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-teal-700">
            Course Registration
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Plan your semester
          </h1>
          <p className="mt-2 max-w-xl text-slate-600">
            Enroll in or drop the Computer Engineering courses you want to take.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
            <p className="text-xs text-slate-500">Courses</p>
            <p className="text-lg font-semibold text-slate-900">{courses.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
            <p className="text-xs text-slate-500">Total units</p>
            <p className="text-lg font-semibold text-slate-900">{totalUnits}</p>
          </div>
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
