'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log locally; no team notification is sent here.
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-off px-4">
      <div className="max-w-lg w-full bg-white p-8 border border-ink-200 rounded-3xl shadow-[0_8px_24px_rgba(35,30,35,0.08)] text-center">
        <h2 className="font-display text-3xl font-extrabold text-ink mb-4">Something went wrong</h2>
        <p className="text-ink-600 mb-6">This page could not load. Try again, or return to the home page.</p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-7 py-3.5 rounded-full text-base font-bold transition-colors"
        >
          Try again
        </button>
        <Link href="/" className="block mt-5 text-teal-700 underline underline-offset-4">Return home</Link>
      </div>
    </div>
  );
}
