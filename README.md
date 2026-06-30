# Ledger — Operations Dashboard

A production-quality responsive admin dashboard with real App Router routes, interactive charts, controlled forms, and full accessibility support. Built with Next.js 16, TypeScript, Tailwind CSS v4, and Recharts.

## Stack

- **Framework:** Next.js 16 (App Router) / React 19
- **Language:** TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS v4 (CSS-variable design tokens, system font stack)
- **Charts:** Recharts (revenue area chart)
- **Icons:** lucide-react

## Route Map

| Route | Page | Content |
|-------|------|---------|
| `/` | Overview | KPI cards + recent orders table |
| `/orders` | Orders | Order metrics + filterable, paginated orders with row expand |
| `/customers` | Customers | Customer metrics + table with avatar initials, click for detail panel |
| `/products` | Products | Product metrics + catalog with stock-level indicators |
| `/reports` | Reports | Report metrics + revenue chart (recharts) + reports table |
| `/settings` | Settings | Controlled form: text/email inputs, toggles, selects, per-section save |

## Project Structure

```
src/
  app/
    layout.tsx                      # Root layout (html/body/globals.css)
    globals.css                     # Design tokens, scrollbar, focus, reduced motion
    (dashboard)/
      layout.tsx                    # Dashboard shell (sidebar + topbar + children)
      page.tsx                      # Overview
      loading.tsx                   # Shared loading skeleton
      error.tsx                     # Shared error boundary
      orders/
        page.tsx, loading.tsx, error.tsx
      customers/
        page.tsx, loading.tsx, error.tsx
      products/
        page.tsx, loading.tsx, error.tsx
      reports/
        page.tsx, loading.tsx, error.tsx
      settings/
        page.tsx, loading.tsx, error.tsx
  components/
    layout/
      sidebar.tsx                   # Link routing, usePathname, focus trap
      topbar.tsx                    # Sticky header, pathname-derived title
    dashboard/
      metric-card.tsx               # Single KPI card with hover state
      metric-grid.tsx               # Responsive grid (prop-driven)
      orders-table.tsx              # Read-only table (Overview page)
    orders/
      orders-view.tsx               # Filters, pagination, row expand
    customers/
      customers-view.tsx            # Avatar initials, detail panel
    products/
      products-view.tsx             # Stock-level indicators
    reports/
      revenue-chart.tsx             # Recharts area chart
      reports-table.tsx             # Reports list
    settings/
      settings-form.tsx             # Controlled inputs, toggles, save feedback
    ui/
      skeleton.tsx                  # Loading skeleton components
      empty-state.tsx               # Empty data placeholder
      status-badge.tsx              # Shared status badge (all variants)
  lib/
    mock/
      nav.ts                        # Navigation items
      overview.ts                   # Overview metrics + recent orders
      orders.ts                     # Order metrics + all orders
      customers.ts                  # Customer metrics + customer list
      products.ts                   # Product metrics + product catalog
      reports.ts                    # Report metrics + chart data + reports list
      settings.ts                   # Settings sections with field options
    icon-map.ts                     # Lucide icon registry
  types/
    index.ts                        # All TypeScript interfaces
```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm run start
```

## Responsive Behavior

- **Mobile (<640px):** Sidebar = off-canvas drawer with focus trap, orders render as stacked cards, metric cards stack 1-up.
- **Tablet (640–1280px):** Metric cards 2-up, table view, sidebar still drawer.
- **Desktop (≥1280px):** Sidebar permanently visible, metric cards 4-up, full table.

## Accessibility

- Visible focus rings (`outline: 2px solid accent`) on all interactive elements
- `aria-current="page"` on active sidebar link
- `aria-label` on icon buttons, search input, and avatar
- Focus trap + Escape-to-close on mobile sidebar drawer
- `<th scope="col">` on all table headers
- `role="switch"` with `aria-checked` on toggle switches
- `prefers-reduced-motion: reduce` respected globally
- WCAG AA contrast verified for all text colors on dark canvas

## Design Tokens

All colors are CSS custom properties in `globals.css` — change once, propagates everywhere:

| Token | Value | Usage |
|-------|-------|-------|
| `--color-canvas` | `#0b0f14` | Page background |
| `--color-surface` | `#121821` | Card/panel backgrounds |
| `--color-surface-raised` | `#161e29` | Hover states, expanded rows |
| `--color-border` | `#232c38` | Borders, dividers |
| `--color-border-hover` | `#2d3848` | Elevated hover borders |
| `--color-ink` | `#e7e9ec` | Primary text |
| `--color-muted` | `#8b95a3` | Secondary text |
| `--color-accent` | `#e8a33d` | Accent (amber) |
| `--color-positive` | `#4fae78` | Success/active states |
| `--color-negative` | `#d97361` | Error/destructive states |

## How to Add a New Page

1. Create `src/app/(dashboard)/your-page/page.tsx` (server component)
2. Create `src/lib/mock/your-page.ts` with typed getter functions
3. Add types to `src/types/index.ts`
4. Add the nav item to `src/lib/mock/nav.ts`
5. Add the icon to `src/lib/icon-map.ts`
6. Create `loading.tsx` and `error.tsx` in the route directory

## What's Mocked vs Real

All data is synchronous mock data in `src/lib/mock/`. Each module exports **typed getter functions** (not bare constants) so swapping to a real API fetch is a one-line change:

```ts
// Before (mock):
export function getOrders(): OrderRow[] { return [...]; }

// After (real):
export async function getOrders(): Promise<OrderRow[]> {
  const res = await fetch('/api/orders');
  return res.json();
}
```

### TODOs for real backend integration:
- **API fetch:** Replace mock getter functions with real fetch calls
- **Authentication:** Add session management and protected routes
- **Server-side pagination:** Currently client-side in OrdersView
- **Search:** Input exists in topbar but is not wired to filter logic
- **Form persistence:** Settings form shows local state only, no API submission
