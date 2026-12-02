// On GitHub Pages the site lives under "/<repo-name>", so we add that prefix.
// A plain <a> tag is used (instead of next/link) so the courses page loads as a
// normal static HTML page, which is the most reliable option for static hosting.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-teal-700">
        CIT-U · Computer Engineering
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
        Course Load Planner
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        Plan your semester by enrolling in or dropping your courses.
      </p>
      <a
        href={`${basePath}/courses/`}
        className="mt-8 rounded-lg bg-teal-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-900"
      >
        View Courses
      </a>
    </main>
  );
}
