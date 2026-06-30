import type { ReportItem } from "@/types";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";

const TYPE_COLORS: Record<ReportItem["type"], string> = {
  Revenue: "text-[var(--color-accent)]",
  Orders: "text-[var(--color-positive)]",
  Customers: "text-[var(--color-ink)]",
  Inventory: "text-[var(--color-muted)]",
};

interface ReportsTableProps {
  reports: ReportItem[];
}

/** Reports breakdown table with type-specific colors. */
export function ReportsTable({ reports }: ReportsTableProps) {
  if (reports.length === 0) {
    return <EmptyState title="No reports" description="Generated reports will appear here." />;
  }

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="font-display text-lg font-semibold">Generated reports</h2>
        <span className="font-tabular text-xs text-[var(--color-muted)]">
          {reports.length} reports
        </span>
      </div>

      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-wide text-[var(--color-muted)]">
              <th scope="col" className="px-5 py-3 font-medium">Report</th>
              <th scope="col" className="px-5 py-3 font-medium">Type</th>
              <th scope="col" className="px-5 py-3 font-medium">Period</th>
              <th scope="col" className="px-5 py-3 font-medium">Generated</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr
                key={report.id}
                className="border-b border-[var(--color-border)] last:border-0 transition-colors duration-150 hover:bg-[var(--color-surface-raised)]"
              >
                <td className="px-5 py-3">
                  <div className="font-medium">{report.title}</div>
                  <div className="font-tabular text-xs text-[var(--color-muted)]">{report.id}</div>
                </td>
                <td className={`px-5 py-3 text-xs font-tabular ${TYPE_COLORS[report.type]}`}>
                  {report.type}
                </td>
                <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{report.period}</td>
                <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{report.generatedAt}</td>
                <td className="px-5 py-3"><StatusBadge status={report.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <ul className="divide-y divide-[var(--color-border)] sm:hidden">
        {reports.map((report) => (
          <li key={report.id} className="px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{report.title}</span>
              <StatusBadge status={report.status} />
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-[var(--color-muted)]">
              <span className="font-tabular">{report.id}</span>
              <span className={`font-tabular ${TYPE_COLORS[report.type]}`}>{report.type}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-[var(--color-muted)]">
              <span className="font-tabular">{report.period}</span>
              <span className="font-tabular">{report.generatedAt}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
