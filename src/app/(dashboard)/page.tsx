import { MetricGrid } from "@/components/dashboard/metric-grid";
import { OrdersTable } from "@/components/dashboard/orders-table";
import { getOverviewMetrics, getRecentOrders } from "@/lib/mock/overview";

/** Overview dashboard — KPI cards + recent orders. Server component. */
export default function OverviewPage() {
  const metrics = getOverviewMetrics();
  const orders = getRecentOrders();

  return (
    <>
      <MetricGrid cards={metrics} />
      <OrdersTable orders={orders} title="Recent orders" />
    </>
  );
}
