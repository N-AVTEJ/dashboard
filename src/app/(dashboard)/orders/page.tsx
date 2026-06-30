import type { Metadata } from "next";
import { MetricGrid } from "@/components/dashboard/metric-grid";
import { OrdersView } from "@/components/orders/orders-view";
import { getOrdersMetrics, getAllOrders } from "@/lib/mock/orders";

export const metadata: Metadata = {
  title: "Orders — Ledger",
  description: "View and manage all orders with filters and pagination.",
};

/** Orders page — metrics + filterable, paginated orders table. */
export default function OrdersPage() {
  const metrics = getOrdersMetrics();
  const orders = getAllOrders();

  return (
    <>
      <MetricGrid cards={metrics} />
      <OrdersView orders={orders} />
    </>
  );
}
