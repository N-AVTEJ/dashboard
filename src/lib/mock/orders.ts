import type { MetricCard, OrderRow } from "@/types";

/** Order-specific KPI metrics. */
export function getOrdersMetrics(): MetricCard[] {
  return [
    { id: "total-orders", label: "Total orders", value: "1,284", delta: "+5.2%", trend: "up" },
    { id: "avg-value", label: "Avg. order value", value: "₹3,756", delta: "+8.1%", trend: "up" },
    { id: "pending", label: "Pending", value: "42", delta: "-12.5%", trend: "up" },
    { id: "failed-rate", label: "Failed rate", value: "2.4%", delta: "+0.6%", trend: "down" },
  ];
}

/** Full orders list for the Orders page. */
export function getAllOrders(): OrderRow[] {
  return [
    { id: "ORD-1042", customer: "Ananya Rao", product: "Pro Plan", amount: "₹2,499", status: "Paid", date: "Jun 28" },
    { id: "ORD-1041", customer: "Vikram Shah", product: "Team Plan", amount: "₹8,999", status: "Pending", date: "Jun 28" },
    { id: "ORD-1040", customer: "Meera Iyer", product: "Starter Plan", amount: "₹999", status: "Paid", date: "Jun 27" },
    { id: "ORD-1039", customer: "Rohan Gupta", product: "Pro Plan", amount: "₹2,499", status: "Failed", date: "Jun 27" },
    { id: "ORD-1038", customer: "Sneha Patil", product: "Team Plan", amount: "₹8,999", status: "Paid", date: "Jun 26" },
    { id: "ORD-1037", customer: "Arjun Nair", product: "Starter Plan", amount: "₹999", status: "Paid", date: "Jun 26" },
    { id: "ORD-1036", customer: "Priya Deshmukh", product: "Pro Plan", amount: "₹2,499", status: "Paid", date: "Jun 25" },
    { id: "ORD-1035", customer: "Karthik Menon", product: "Team Plan", amount: "₹8,999", status: "Pending", date: "Jun 25" },
    { id: "ORD-1034", customer: "Deepa Joshi", product: "Enterprise Plan", amount: "₹24,999", status: "Paid", date: "Jun 24" },
    { id: "ORD-1033", customer: "Rahul Verma", product: "Pro Plan", amount: "₹2,499", status: "Failed", date: "Jun 24" },
    { id: "ORD-1032", customer: "Nisha Kapoor", product: "Starter Plan", amount: "₹999", status: "Paid", date: "Jun 23" },
    { id: "ORD-1031", customer: "Amit Sharma", product: "Team Plan", amount: "₹8,999", status: "Paid", date: "Jun 23" },
  ];
}
