// src/app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-off px-4">
      <div className="max-w-lg w-full bg-white p-8 border border-ink-200 rounded-3xl shadow-[0_8px_24px_rgba(35,30,35,0.08)] text-center">
        <h1 className="font-display text-3xl font-extrabold text-ink mb-4">Page not found</h1>
        <p className="text-ink-600 mb-6">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-7 py-3.5 rounded-full text-base font-bold transition-colors"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
