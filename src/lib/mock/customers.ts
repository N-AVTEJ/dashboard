import type { MetricCard, Customer } from "@/types";

/** Customer-specific KPI metrics. */
export function getCustomersMetrics(): MetricCard[] {
  return [
    { id: "total-customers", label: "Total customers", value: "2,847", delta: "+9.3%", trend: "up" },
    { id: "new-month", label: "New this month", value: "312", delta: "-2.1%", trend: "down" },
    { id: "avg-ltv", label: "Avg. lifetime value", value: "₹18,420", delta: "+14.7%", trend: "up" },
    { id: "churn", label: "Churn rate", value: "3.2%", delta: "-0.8%", trend: "up" },
  ];
}

/** Full customer list. */
export function getCustomers(): Customer[] {
  return [
    { id: "CUS-001", name: "Ananya Rao", email: "ananya@techcorp.in", totalSpent: "₹1,24,500", ordersCount: 18, joinedDate: "Jan 2024", lastActive: "2 hours ago", status: "Active" },
    { id: "CUS-002", name: "Vikram Shah", email: "vikram@startupx.io", totalSpent: "₹89,990", ordersCount: 12, joinedDate: "Mar 2024", lastActive: "1 day ago", status: "Active" },
    { id: "CUS-003", name: "Meera Iyer", email: "meera@designstudio.co", totalSpent: "₹45,600", ordersCount: 8, joinedDate: "May 2024", lastActive: "3 days ago", status: "Active" },
    { id: "CUS-004", name: "Rohan Gupta", email: "rohan@finserve.in", totalSpent: "₹32,400", ordersCount: 5, joinedDate: "Jun 2024", lastActive: "2 weeks ago", status: "Inactive" },
    { id: "CUS-005", name: "Sneha Patil", email: "sneha@cloudops.dev", totalSpent: "₹67,800", ordersCount: 9, joinedDate: "Feb 2024", lastActive: "5 hours ago", status: "Active" },
    { id: "CUS-006", name: "Arjun Nair", email: "arjun@analytix.in", totalSpent: "₹15,200", ordersCount: 3, joinedDate: "Aug 2024", lastActive: "3 months ago", status: "Churned" },
    { id: "CUS-007", name: "Priya Deshmukh", email: "priya@mediahub.co", totalSpent: "₹98,700", ordersCount: 14, joinedDate: "Dec 2023", lastActive: "12 hours ago", status: "Active" },
    { id: "CUS-008", name: "Karthik Menon", email: "karthik@devhouse.io", totalSpent: "₹54,300", ordersCount: 7, joinedDate: "Apr 2024", lastActive: "4 days ago", status: "Active" },
  ];
}
