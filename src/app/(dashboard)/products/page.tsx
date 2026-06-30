import type { Metadata } from "next";
import { MetricGrid } from "@/components/dashboard/metric-grid";
import { ProductsView } from "@/components/products/products-view";
import { getProductsMetrics, getProducts } from "@/lib/mock/products";

export const metadata: Metadata = {
  title: "Products — Ledger",
  description: "Product catalog with stock levels, pricing, and sales data.",
};

/** Products page — metrics + product catalog table with stock indicators. */
export default function ProductsPage() {
  const metrics = getProductsMetrics();
  const products = getProducts();

  return (
    <>
      <MetricGrid cards={metrics} />
      <ProductsView products={products} />
    </>
  );
}
