import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-display text-8xl font-extrabold text-jblue/15 mb-4">404</p>
        <h1 className="font-display text-3xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-blue-200/60 mb-8">This page doesn&apos;t exist — but your child&apos;s coding future does.</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="font-bold text-sm px-5 py-2.5 rounded-lg text-white transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)" }}>
            Back to Home
          </Link>
          <Link href="/courses" className="border border-jblue/25 hover:border-jblue/50 text-blue-300/70 text-sm px-5 py-2.5 rounded-lg transition-colors">
            View Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
