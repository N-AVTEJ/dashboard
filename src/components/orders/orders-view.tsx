"use client";

import { useState, useMemo, Fragment } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { OrderRow, OrderStatus } from "@/types";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";

const STATUSES: OrderStatus[] = ["Paid", "Pending", "Failed"];
const PAGE_SIZE = 5;

interface OrdersViewProps {
  orders: OrderRow[];
}

/** Orders page view with status filter, pagination, and row-detail expand. */
export function OrdersView({ orders }: OrdersViewProps) {
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "All">("All");
  const [page, setPage] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (statusFilter === "All") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  /* Reset to page 0 when filter changes */
  const handleFilterChange = (status: OrderStatus | "All") => {
    setStatusFilter(status);
    setPage(0);
    setExpandedId(null);
  };

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      {/* Header with filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="font-display text-lg font-semibold">All orders</h2>
        <div className="flex items-center gap-2">
          {(["All", ...STATUSES] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleFilterChange(s)}
              className={`rounded-full px-3 py-1 text-xs font-tabular transition-colors duration-150 ${
                statusFilter === s
                  ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                  : "text-[var(--color-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-ink)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {paginated.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title="No orders found"
            description={`No orders match the "${statusFilter}" filter.`}
          />
        </div>
      ) : (
        <>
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
                  <th scope="col" className="w-10 px-3 py-3"><span className="sr-only">Expand</span></th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((order) => (
                  <Fragment key={order.id}>
                    <tr
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                      className="cursor-pointer border-b border-[var(--color-border)] last:border-0 transition-colors duration-150 hover:bg-[var(--color-surface-raised)]"
                    >
                      <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{order.id}</td>
                      <td className="px-5 py-3">{order.customer}</td>
                      <td className="px-5 py-3 text-[var(--color-muted)]">{order.product}</td>
                      <td className="font-tabular px-5 py-3">{order.amount}</td>
                      <td className="px-5 py-3"><StatusBadge status={order.status} /></td>
                      <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{order.date}</td>
                      <td className="px-3 py-3 text-[var(--color-muted)]">
                        {expandedId === order.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </td>
                    </tr>
                    {expandedId === order.id && (
                      <tr key={`${order.id}-detail`} className="border-b border-[var(--color-border)]">
                        <td colSpan={7} className="bg-[var(--color-surface-raised)] px-5 py-4">
                          <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                            <div>
                              <span className="text-xs uppercase text-[var(--color-muted)]">Order ID</span>
                              <p className="font-tabular mt-1">{order.id}</p>
                            </div>
                            <div>
                              <span className="text-xs uppercase text-[var(--color-muted)]">Customer</span>
                              <p className="mt-1">{order.customer}</p>
                            </div>
                            <div>
                              <span className="text-xs uppercase text-[var(--color-muted)]">Product</span>
                              <p className="mt-1">{order.product}</p>
                            </div>
                            <div>
                              <span className="text-xs uppercase text-[var(--color-muted)]">Amount</span>
                              <p className="font-tabular mt-1">{order.amount}</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked cards */}
          <ul className="divide-y divide-[var(--color-border)] sm:hidden">
            {paginated.map((order) => (
              <li key={order.id} className="px-5 py-4">
                <button
                  type="button"
                  onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                  className="w-full text-left"
                >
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
                </button>
                {expandedId === order.id && (
                  <div className="mt-3 rounded bg-[var(--color-surface-raised)] p-3 text-sm">
                    <p className="text-xs text-[var(--color-muted)]">Full order details for {order.id}</p>
                    <p className="mt-1">Customer: {order.customer}</p>
                    <p>Product: {order.product}</p>
                    <p className="font-tabular">Amount: {order.amount}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
        <div className="flex items-center justify-between border-t border-[var(--color-border)] px-5 py-3">
          <span className="font-tabular text-xs text-[var(--color-muted)]">
            Page {page + 1} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
              className="rounded px-3 py-1 text-xs transition-colors duration-150 disabled:opacity-40 text-[var(--color-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-ink)]"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
              className="rounded px-3 py-1 text-xs transition-colors duration-150 disabled:opacity-40 text-[var(--color-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-ink)]"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
