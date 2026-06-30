import type { MetricCard, ReportItem, RevenueDataPoint } from "@/types";

/** Report-specific KPI metrics. */
export function getReportsMetrics(): MetricCard[] {
  return [
    { id: "generated", label: "Reports generated", value: "156", delta: "+23", trend: "up" },
    { id: "scheduled", label: "Scheduled", value: "12", delta: "+3", trend: "up" },
    { id: "avg-time", label: "Avg. processing", value: "4.2s", delta: "-1.1s", trend: "up" },
    { id: "failed-reports", label: "Failed", value: "2", delta: "-3", trend: "up" },
  ];
}

/** Report list. */
export function getReports(): ReportItem[] {
  return [
    { id: "RPT-048", title: "Monthly Revenue Summary", type: "Revenue", period: "June 2025", generatedAt: "Jun 28, 14:30", status: "Ready" },
    { id: "RPT-047", title: "Customer Acquisition Report", type: "Customers", period: "Q2 2025", generatedAt: "Jun 27, 09:15", status: "Ready" },
    { id: "RPT-046", title: "Order Fulfillment Analysis", type: "Orders", period: "June 2025", generatedAt: "Jun 26, 16:42", status: "Ready" },
    { id: "RPT-045", title: "Inventory Turnover Report", type: "Inventory", period: "June 2025", generatedAt: "Jun 25, 11:00", status: "Processing" },
    { id: "RPT-044", title: "Weekly Revenue Snapshot", type: "Revenue", period: "W26 2025", generatedAt: "Jun 24, 08:00", status: "Ready" },
    { id: "RPT-043", title: "Customer Churn Analysis", type: "Customers", period: "Q2 2025", generatedAt: "Jun 23, 13:20", status: "Failed" },
  ];
}

/** Revenue over time — used by the AreaChart on the Reports page. */
export function getRevenueOverTime(): RevenueDataPoint[] {
  return [
    { month: "Jan", revenue: 285000, orders: 820 },
    { month: "Feb", revenue: 310000, orders: 910 },
    { month: "Mar", revenue: 342000, orders: 985 },
    { month: "Apr", revenue: 398000, orders: 1050 },
    { month: "May", revenue: 445000, orders: 1180 },
    { month: "Jun", revenue: 482300, orders: 1284 },
  ];
}
