import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { MetricCard } from "@/types";

/** Single KPI card with label, value, and trend delta badge. */
export function MetricCardItem({ card }: { card: MetricCard }) {
  const isUp = card.trend === "up";
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors duration-150 hover:border-[var(--color-border-hover)]">
      <p className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
        {card.label}
      </p>
      <p className="font-tabular mt-2 text-2xl font-semibold sm:text-3xl">
        {card.value}
      </p>
      <div
        className={`mt-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-tabular ${
          isUp
            ? "bg-[var(--color-positive)]/10 text-[var(--color-positive)]"
            : "bg-[var(--color-negative)]/10 text-[var(--color-negative)]"
        }`}
      >
        {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {card.delta}
      </div>
    </div>
  );
}
