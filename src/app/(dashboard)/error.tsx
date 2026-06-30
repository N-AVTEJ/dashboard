"use client";

import { AlertTriangle } from "lucide-react";

/** Error boundary for dashboard route segments. */
export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--color-negative)]/20 bg-[var(--color-surface)] px-6 py-16 text-center">
      <AlertTriangle size={40} strokeWidth={1.25} className="text-[var(--color-negative)]" />
      <h2 className="mt-4 font-display text-lg font-semibold">Something went wrong</h2>
      <p className="mt-1 max-w-sm text-sm text-[var(--color-muted)]">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-canvas)] transition-opacity duration-150 hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}
