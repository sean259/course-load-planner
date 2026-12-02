import CourseCard from "@/components/CourseCard";

// Server Component: no "use client" here.
// The four CIT-U Computer Engineering courses, each with a unique id.
const courses = [
  { id: 1, code: "CPE331", title: "Data and Digital Communications", units: 3 },
  { id: 2, code: "CPE361", title: "Logic Circuits and Design", units: 4 },
  { id: 3, code: "CPE363", title: "Software Design", units: 4 },
  { id: 4, code: "CPE381", title: "Computer Engineering Drafting and Design", units: 1 },
];

export default function CoursesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-teal-700">
          CIT-U · Computer Engineering
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">
          Course Load Planner
        </h1>
        <p className="mt-2 text-slate-600">
          Select the courses you want to take this semester.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
