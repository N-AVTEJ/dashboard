import type { Metadata } from "next";
import { MetricGrid } from "@/components/dashboard/metric-grid";
import { CustomersView } from "@/components/customers/customers-view";
import { getCustomersMetrics, getCustomers } from "@/lib/mock/customers";

export const metadata: Metadata = {
  title: "Customers — Ledger",
  description: "Customer list with lifetime value, order history, and activity.",
};

/** Customers page — metrics + customer list with detail panel. */
export default function CustomersPage() {
  const metrics = getCustomersMetrics();
  const customers = getCustomers();

  return (
    <>
      <MetricGrid cards={metrics} />
      <CustomersView customers={customers} />
    </>
  );
}
