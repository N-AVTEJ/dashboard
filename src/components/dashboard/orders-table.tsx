import type { OrderRow } from "@/types";
import { StatusBadge } from "@/components/ui/status-badge";

interface OrdersTableProps {
  orders: OrderRow[];
  title?: string;
}

/** Read-only orders table — used on the Overview page. For interactive features, use OrdersView. */
export function OrdersTable({ orders, title = "Recent orders" }: OrdersTableProps) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="font-display text-lg font-semibold">{title}</h2>
        <span className="font-tabular text-xs text-[var(--color-muted)]">
          {orders.length} orders
        </span>
      </div>

      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-wide text-[var(--color-muted)]">
              <th scope="col" className="px-5 py-3 font-medium">Order</th>
              <th scope="col" className="px-5 py-3 font-medium">Customer</th>
              <th scope="col" className="px-5 py-3 font-medium">Product</th>
              <th scope="col" className="px-5 py-3 font-medium">Amount</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
              <th scope="col" className="px-5 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-[var(--color-border)] last:border-0 transition-colors duration-150 hover:bg-[var(--color-surface-raised)]"
              >
                <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{order.id}</td>
                <td className="px-5 py-3">{order.customer}</td>
                <td className="px-5 py-3 text-[var(--color-muted)]">{order.product}</td>
                <td className="font-tabular px-5 py-3">{order.amount}</td>
                <td className="px-5 py-3"><StatusBadge status={order.status} /></td>
                <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <ul className="divide-y divide-[var(--color-border)] sm:hidden">
        {orders.map((order) => (
          <li key={order.id} className="px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{order.customer}</span>
              <StatusBadge status={order.status} />
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-[var(--color-muted)]">
              <span className="font-tabular">{order.id}</span>
              <span>{order.product}</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-tabular text-base font-semibold">{order.amount}</span>
              <span className="font-tabular text-xs text-[var(--color-muted)]">{order.date}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
