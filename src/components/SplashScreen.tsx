import CircuitBackground from "@/components/CircuitBackground";
import Logo from "@/components/Logo";

// Loading screen shown when the website first opens.
// It needs no JavaScript: CSS animations in globals.css fill the progress bar,
// then fade the whole screen out after about 1.5 seconds.
export default function SplashScreen() {
  return (
    <div
      role="status"
      aria-label="Loading Course Load Planner"
      className="splash fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-800 px-6 text-center text-white"
    >
      <CircuitBackground />

      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
        <Logo className="h-9 w-9" />
      </div>

      <p className="relative mt-5 text-2xl font-bold tracking-tight">Course Load Planner</p>
      <p className="relative mt-1 text-sm text-teal-100">CIT-U · Computer Engineering</p>

      <div className="relative mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/20">
        <div className="splash-bar h-full w-full rounded-full bg-gradient-to-r from-emerald-300 to-white" />
      </div>
      <p className="relative mt-3 text-xs uppercase tracking-widest text-teal-100">
        Loading courses…
      </p>
    </div>
  );
}
