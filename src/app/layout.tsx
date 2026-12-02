import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Course Load Planner",
  description: "CIT-U Computer Engineering course registration planner",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SplashScreen />

        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-800 text-white">
                <Logo className="h-5 w-5" />
              </span>
              <span className="font-semibold text-slate-900">Course Load Planner</span>
            </div>
            <span className="hidden text-sm text-slate-500 sm:block">
              CIT-U · Computer Engineering
            </span>
          </div>
        </nav>

        {children}

        <footer className="border-t border-slate-200 bg-white">
          <p className="mx-auto w-full max-w-6xl px-4 py-5 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
            Course Load Planner · Finals Lecture Exam · Built with Next.js and React
          </p>
        </footer>
      </body>
    </html>
  );
}
