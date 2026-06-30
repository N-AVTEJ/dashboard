import type { Metadata } from "next";
import { MetricGrid } from "@/components/dashboard/metric-grid";
import { RevenueChart } from "@/components/reports/revenue-chart";
import { ReportsTable } from "@/components/reports/reports-table";
import { getReportsMetrics, getReports, getRevenueOverTime } from "@/lib/mock/reports";

export const metadata: Metadata = {
  title: "Reports — Ledger",
  description: "Revenue analytics, generated reports, and data exports.",
};

/** Reports page — metrics + revenue chart + reports table. */
export default function ReportsPage() {
  const metrics = getReportsMetrics();
  const reports = getReports();
  const revenueData = getRevenueOverTime();

  return (
    <>
      <MetricGrid cards={metrics} />
      <RevenueChart data={revenueData} />
      <ReportsTable reports={reports} />
    </>
  );
}
