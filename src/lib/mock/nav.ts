import type { NavItem } from "@/types";

/** Sidebar navigation items. Each `href` maps to an App Router route. */
export function getNavItems(): NavItem[] {
  return [
    { id: "overview", label: "Overview", href: "/", icon: "LayoutGrid" },
    { id: "orders", label: "Orders", href: "/orders", icon: "Receipt" },
    { id: "customers", label: "Customers", href: "/customers", icon: "Users" },
    { id: "products", label: "Products", href: "/products", icon: "Package" },
    { id: "reports", label: "Reports", href: "/reports", icon: "BarChart3" },
    { id: "settings", label: "Settings", href: "/settings", icon: "Settings" },
  ];
}
