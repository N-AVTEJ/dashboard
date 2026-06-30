"use client";

import { useState } from "react";
import type { Customer } from "@/types";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { X } from "lucide-react";

interface CustomersViewProps {
  customers: Customer[];
}

/** Extract initials from a full name (first + last letter). */
function getInitials(name: string): string {
  const parts = name.split(" ");
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/** Customer detail side panel. */
function CustomerDetail({
  customer,
  onClose,
}: {
  customer: Customer;
  onClose: () => void;
}) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent)] font-tabular text-sm font-semibold text-[var(--color-canvas)]">
            {getInitials(customer.name)}
          </div>
          <div>
            <p className="font-medium">{customer.name}</p>
            <p className="text-xs text-[var(--color-muted)]">{customer.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-1 text-[var(--color-muted)] transition-colors duration-150 hover:text-[var(--color-ink)]"
          aria-label="Close detail panel"
        >
          <X size={16} />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-xs uppercase text-[var(--color-muted)]">Total spent</span>
          <p className="font-tabular mt-1 font-semibold">{customer.totalSpent}</p>
        </div>
        <div>
          <span className="text-xs uppercase text-[var(--color-muted)]">Orders</span>
          <p className="font-tabular mt-1 font-semibold">{customer.ordersCount}</p>
        </div>
        <div>
          <span className="text-xs uppercase text-[var(--color-muted)]">Joined</span>
          <p className="font-tabular mt-1">{customer.joinedDate}</p>
        </div>
        <div>
          <span className="text-xs uppercase text-[var(--color-muted)]">Last active</span>
          <p className="font-tabular mt-1">{customer.lastActive}</p>
        </div>
        <div>
          <span className="text-xs uppercase text-[var(--color-muted)]">Status</span>
          <div className="mt-1"><StatusBadge status={customer.status} /></div>
        </div>
      </div>
    </div>
  );
}

/** Customers page view with avatar initials, table, and row-click detail panel. */
export function CustomersView({ customers }: CustomersViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCustomer = customers.find((c) => c.id === selectedId) ?? null;

  if (customers.length === 0) {
    return <EmptyState title="No customers" description="Customer data will appear here once available." />;
  }

  return (
    <div className="space-y-4">
      {selectedCustomer && (
        <CustomerDetail
          customer={selectedCustomer}
          onClose={() => setSelectedId(null)}
        />
      )}

      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
          <h2 className="font-display text-lg font-semibold">All customers</h2>
          <span className="font-tabular text-xs text-[var(--color-muted)]">
            {customers.length} total
          </span>
        </div>

        {/* Desktop / tablet table */}
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-wide text-[var(--color-muted)]">
                <th scope="col" className="px-5 py-3 font-medium">Customer</th>
                <th scope="col" className="px-5 py-3 font-medium">Email</th>
                <th scope="col" className="px-5 py-3 font-medium">Total spent</th>
                <th scope="col" className="px-5 py-3 font-medium">Orders</th>
                <th scope="col" className="px-5 py-3 font-medium">Last active</th>
                <th scope="col" className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => setSelectedId(customer.id)}
                  className="cursor-pointer border-b border-[var(--color-border)] last:border-0 transition-colors duration-150 hover:bg-[var(--color-surface-raised)]"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] font-tabular text-[10px] font-semibold text-[var(--color-canvas)]">
                        {getInitials(customer.name)}
                      </div>
                      <span className="font-medium">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-[var(--color-muted)]">{customer.email}</td>
                  <td className="font-tabular px-5 py-3">{customer.totalSpent}</td>
                  <td className="font-tabular px-5 py-3 text-center">{customer.ordersCount}</td>
                  <td className="font-tabular px-5 py-3 text-[var(--color-muted)]">{customer.lastActive}</td>
                  <td className="px-5 py-3"><StatusBadge status={customer.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <ul className="divide-y divide-[var(--color-border)] sm:hidden">
          {customers.map((customer) => (
            <li key={customer.id}>
              <button
                type="button"
                onClick={() => setSelectedId(customer.id)}
                className="w-full px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] font-tabular text-xs font-semibold text-[var(--color-canvas)]">
                    {getInitials(customer.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{customer.name}</span>
                      <StatusBadge status={customer.status} />
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[var(--color-muted)]">{customer.email}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between pl-11">
                  <span className="font-tabular text-base font-semibold">{customer.totalSpent}</span>
                  <span className="font-tabular text-xs text-[var(--color-muted)]">{customer.lastActive}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
