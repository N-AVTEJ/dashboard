/* ------------------------------------------------------------------ */
/*  Shared metric card                                                */
/* ------------------------------------------------------------------ */

/** KPI metric card displayed at the top of each page. */
export interface MetricCard {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                        */
/* ------------------------------------------------------------------ */

/** Sidebar navigation entry. `href` maps to an App Router route. */
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
}

/* ------------------------------------------------------------------ */
/*  Orders                                                            */
/* ------------------------------------------------------------------ */

export type OrderStatus = "Paid" | "Pending" | "Failed";

/** A single order row in the orders table. */
export interface OrderRow {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: OrderStatus;
  date: string;
}

/* ------------------------------------------------------------------ */
/*  Customers                                                         */
/* ------------------------------------------------------------------ */

export type CustomerStatus = "Active" | "Inactive" | "Churned";

/** Customer entity for the Customers page. */
export interface Customer {
  id: string;
  name: string;
  email: string;
  totalSpent: string;
  ordersCount: number;
  joinedDate: string;
  lastActive: string;
  status: CustomerStatus;
}

/* ------------------------------------------------------------------ */
/*  Products                                                          */
/* ------------------------------------------------------------------ */

export type ProductStatus = "Active" | "Draft" | "Archived";

/** Product entity for the Products page. */
export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  soldCount: number;
  status: ProductStatus;
}

/* ------------------------------------------------------------------ */
/*  Reports                                                           */
/* ------------------------------------------------------------------ */

export type ReportType = "Revenue" | "Orders" | "Customers" | "Inventory";
export type ReportStatus = "Ready" | "Processing" | "Failed";

/** Generated report entry for the Reports page. */
export interface ReportItem {
  id: string;
  title: string;
  type: ReportType;
  period: string;
  generatedAt: string;
  status: ReportStatus;
}

/** Single data point for the revenue-over-time chart. */
export interface RevenueDataPoint {
  month: string;
  revenue: number;
  orders: number;
}

/* ------------------------------------------------------------------ */
/*  Settings                                                          */
/* ------------------------------------------------------------------ */

export type SettingsFieldType = "text" | "email" | "toggle" | "select";

/** A single field within a settings section. */
export interface SettingsField {
  id: string;
  label: string;
  value: string;
  type: SettingsFieldType;
  options?: string[];
}

/** A group of related settings. */
export interface SettingsSection {
  id: string;
  title: string;
  description: string;
  fields: SettingsField[];
}
