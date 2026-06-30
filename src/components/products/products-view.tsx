import type { Product } from "@/types";
import { StatusBadge } from "@/components/ui/status-badge";
import { EmptyState } from "@/components/ui/empty-state";

interface ProductsViewProps {
  products: Product[];
}

/** Derive a stock-level label for the StatusBadge. */
function getStockLabel(stock: number): string {
  if (stock === 0) return "Out of stock";
  if (stock < 10) return "Low stock";
  return "In stock";
}

/** Products page view with stock-level indicators and responsive table. */
export function ProductsView({ products }: ProductsViewProps) {
  if (products.length === 0) {
    return <EmptyState title="No products" description="Product catalog will appear here once available." />;
  }

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <h2 className="font-display text-lg font-semibold">Product catalog</h2>
        <span className="font-tabular text-xs text-[var(--color-muted)]">
          {products.length} products
        </span>
      </div>

      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-wide text-[var(--color-muted)]">
              <th scope="col" className="px-5 py-3 font-medium">Product</th>
              <th scope="col" className="px-5 py-3 font-medium">Category</th>
              <th scope="col" className="px-5 py-3 font-medium">Price</th>
              <th scope="col" className="px-5 py-3 font-medium">Stock</th>
              <th scope="col" className="px-5 py-3 font-medium">Sold</th>
              <th scope="col" className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-[var(--color-border)] last:border-0 transition-colors duration-150 hover:bg-[var(--color-surface-raised)]"
              >
                <td className="px-5 py-3">
                  <div className="font-medium">{product.name}</div>
                  <div className="font-tabular text-xs text-[var(--color-muted)]">{product.id}</div>
                </td>
                <td className="px-5 py-3 text-[var(--color-muted)]">{product.category}</td>
                <td className="font-tabular px-5 py-3">{product.price}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-tabular">{product.stock}</span>
                    <StatusBadge status={getStockLabel(product.stock)} />
                  </div>
                </td>
                <td className="font-tabular px-5 py-3 text-center">
                  {product.soldCount.toLocaleString("en-IN")}
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={product.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <ul className="divide-y divide-[var(--color-border)] sm:hidden">
        {products.map((product) => (
          <li key={product.id} className="px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{product.name}</span>
              <StatusBadge status={product.status} />
            </div>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              {product.category} · {product.id}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-tabular text-base font-semibold">{product.price}</span>
              <StatusBadge status={getStockLabel(product.stock)} />
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-[var(--color-muted)]">
              <span className="font-tabular">{product.stock} in stock</span>
              <span className="font-tabular">{product.soldCount.toLocaleString("en-IN")} sold</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
