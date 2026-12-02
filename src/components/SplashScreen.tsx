import Aurora from "@/components/Aurora";
import Logo from "@/components/Logo";

// Loading screen shown when the website first opens.
// It needs no JavaScript: CSS animations in globals.css fill the progress bar,
// then fade the whole screen out after about 1.5 seconds.
export default function SplashScreen() {
  return (
    <div
      role="status"
      aria-label="Loading Course Load Planner"
      className="splash fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#042f2e] px-6 text-center text-white"
    >
      <Aurora />

      <div className="splash-logo relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/25 backdrop-blur-md">
        <span className="logo-ring absolute inset-0 rounded-3xl ring-2 ring-emerald-300/60" />
        <Logo className="h-10 w-10" />
      </div>

      <p className="splash-text relative mt-6 font-display text-4xl tracking-tight">
        Course Load <span className="italic text-amber-200">Planner</span>
      </p>
      <p className="splash-text relative mt-2 text-sm text-teal-100" style={{ animationDelay: "0.15s" }}>
        CIT-U · BS Computer Engineering
      </p>

      <div className="relative mt-10 h-[3px] w-56 overflow-hidden rounded-full bg-white/15">
        <div className="splash-bar h-full w-full rounded-full bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200" />
      </div>
      <p className="relative mt-3 text-xs uppercase tracking-[0.25em] text-teal-100">
        Preparing your curriculum
      </p>
    </div>
  );
}
