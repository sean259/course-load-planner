import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Logo from "@/components/Logo";
import SplashScreen from "@/components/SplashScreen";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Elegant serif font used for the big headings
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Course Load Planner · CIT-U Computer Engineering",
  description: "Explore the CIT-U BS Computer Engineering curriculum and build your course load.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SplashScreen />

        <nav className="sticky top-0 z-30 border-b border-stone-200/70 bg-[#f6f5f1]/80 backdrop-blur-xl">
          <div
            aria-hidden="true"
            className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-teal-600 via-emerald-400 to-amber-300"
          />
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-teal-700 text-white shadow-md shadow-teal-900/20">
                <Logo className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight text-stone-900">Course Load Planner</span>
                <span className="block text-xs text-stone-600">CIT-U · BS Computer Engineering</span>
              </span>
            </div>
            <span className="hidden rounded-full border border-stone-300/80 bg-white/60 px-3 py-1 text-xs font-medium text-stone-700 sm:block">
              Third &amp; Fourth Year Curriculum
            </span>
          </div>
        </nav>

        {children}

        <footer className="mt-16 border-t border-stone-200/80">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-8 text-center text-sm text-stone-600 sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <p>
              <span className="font-display text-lg italic text-stone-900">Course Load Planner</span>
              <span className="mx-2 text-stone-400">/</span>
              Finals Lecture Exam
            </p>
            <p>Built with Next.js, React &amp; TypeScript</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
