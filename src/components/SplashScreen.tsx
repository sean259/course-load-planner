import Logo from "@/components/Logo";

// Loading screen shown when the website first opens.
// It needs no JavaScript: CSS animations in globals.css fill the progress bar,
// then fade the whole screen out after about 1.5 seconds.
export default function SplashScreen() {
  return (
    <div
      role="status"
      aria-label="Loading Course Load Planner"
      className="splash fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-800 px-6 text-center text-white"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
        <Logo className="h-9 w-9" />
      </div>

      <p className="mt-5 text-2xl font-bold tracking-tight">Course Load Planner</p>
      <p className="mt-1 text-sm text-teal-100/80">CIT-U · Computer Engineering</p>

      <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/20">
        <div className="splash-bar h-full w-full rounded-full bg-gradient-to-r from-emerald-300 to-white" />
      </div>
      <p className="mt-3 text-xs uppercase tracking-widest text-teal-100/70">
        Loading courses…
      </p>
    </div>
  );
}
