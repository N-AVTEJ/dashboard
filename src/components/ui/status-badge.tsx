/** Style map keyed by status string — covers all semantic variants. */
const VARIANT_STYLES: Record<string, string> = {
  /* Order statuses */
  Paid: "bg-[var(--color-positive)]/10 text-[var(--color-positive)]",
  Pending: "bg-[var(--color-accent)]/10 text-[var(--color-accent)]",
  Failed: "bg-[var(--color-negative)]/10 text-[var(--color-negative)]",

  /* Customer statuses */
  Active: "bg-[var(--color-positive)]/10 text-[var(--color-positive)]",
  Inactive: "bg-[var(--color-accent)]/10 text-[var(--color-accent)]",
  Churned: "bg-[var(--color-negative)]/10 text-[var(--color-negative)]",

  /* Product statuses */
  Draft: "bg-[var(--color-accent)]/10 text-[var(--color-accent)]",
  Archived: "bg-[var(--color-negative)]/10 text-[var(--color-negative)]",

  /* Report statuses */
  Ready: "bg-[var(--color-positive)]/10 text-[var(--color-positive)]",
  Processing: "bg-[var(--color-accent)]/10 text-[var(--color-accent)]",

  /* Stock levels */
  "In stock": "bg-[var(--color-positive)]/10 text-[var(--color-positive)]",
  "Low stock": "bg-[var(--color-accent)]/10 text-[var(--color-accent)]",
  "Out of stock": "bg-[var(--color-negative)]/10 text-[var(--color-negative)]",
};

const FALLBACK = "bg-[var(--color-muted)]/10 text-[var(--color-muted)]";

interface StatusBadgeProps {
  status: string;
}

/** Reusable badge with semantic tinted background. Handles all status variants. */
export function StatusBadge({ status }: StatusBadgeProps) {
  const style = VARIANT_STYLES[status] ?? FALLBACK;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-tabular ${style}`}
    >
      {status}
    </span>
  );
}
