import type { MetricCard, OrderRow } from "@/types";

/** Overview KPI metrics. */
export function getOverviewMetrics(): MetricCard[] {
  return [
    { id: "revenue", label: "Total revenue", value: "₹4,82,300", delta: "+12.4%", trend: "up" },
    { id: "orders", label: "Orders", value: "1,284", delta: "+5.2%", trend: "up" },
    { id: "customers", label: "New customers", value: "312", delta: "-2.1%", trend: "down" },
    { id: "refunds", label: "Refund rate", value: "1.8%", delta: "+0.3%", trend: "down" },
  ];
}

/** Recent orders shown on the Overview page. */
export function getRecentOrders(): OrderRow[] {
  return [
    { id: "ORD-1042", customer: "Ananya Rao", product: "Pro Plan", amount: "₹2,499", status: "Paid", date: "Jun 28" },
    { id: "ORD-1041", customer: "Vikram Shah", product: "Team Plan", amount: "₹8,999", status: "Pending", date: "Jun 28" },
    { id: "ORD-1040", customer: "Meera Iyer", product: "Starter Plan", amount: "₹999", status: "Paid", date: "Jun 27" },
    { id: "ORD-1039", customer: "Rohan Gupta", product: "Pro Plan", amount: "₹2,499", status: "Failed", date: "Jun 27" },
    { id: "ORD-1038", customer: "Sneha Patil", product: "Team Plan", amount: "₹8,999", status: "Paid", date: "Jun 26" },
    { id: "ORD-1037", customer: "Arjun Nair", product: "Starter Plan", amount: "₹999", status: "Paid", date: "Jun 26" },
  ];
}
