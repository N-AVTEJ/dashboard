import type { MetricCard, Product } from "@/types";

/** Product-specific KPI metrics. */
export function getProductsMetrics(): MetricCard[] {
  return [
    { id: "active-products", label: "Active products", value: "24", delta: "+4", trend: "up" },
    { id: "out-of-stock", label: "Out of stock", value: "3", delta: "+1", trend: "down" },
    { id: "avg-price", label: "Avg. price", value: "₹5,124", delta: "+6.2%", trend: "up" },
    { id: "total-sold", label: "Units sold (MTD)", value: "1,847", delta: "+11.3%", trend: "up" },
  ];
}

/** Full product catalog. */
export function getProducts(): Product[] {
  return [
    { id: "PRD-001", name: "Starter Plan", category: "Subscription", price: "₹999", stock: 999, soldCount: 482, status: "Active" },
    { id: "PRD-002", name: "Pro Plan", category: "Subscription", price: "₹2,499", stock: 999, soldCount: 318, status: "Active" },
    { id: "PRD-003", name: "Team Plan", category: "Subscription", price: "₹8,999", stock: 999, soldCount: 145, status: "Active" },
    { id: "PRD-004", name: "Enterprise Plan", category: "Subscription", price: "₹24,999", stock: 999, soldCount: 42, status: "Active" },
    { id: "PRD-005", name: "API Access Add-on", category: "Add-on", price: "₹1,499", stock: 8, soldCount: 267, status: "Active" },
    { id: "PRD-006", name: "White-label Kit", category: "Add-on", price: "₹14,999", stock: 0, soldCount: 89, status: "Draft" },
    { id: "PRD-007", name: "Data Export Module", category: "Add-on", price: "₹499", stock: 999, soldCount: 534, status: "Active" },
    { id: "PRD-008", name: "Legacy Plan", category: "Subscription", price: "₹1,999", stock: 0, soldCount: 12, status: "Archived" },
  ];
}
