# Ledger — Operations Dashboard

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-06B6D4?style=flat&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

A production-ready, fully accessible admin dashboard built with modern web technologies. Features real App Router routes, interactive charts, advanced form controls, and enterprise-grade accessibility support.

[Live Demo](#) • [Documentation](#) • [GitHub](https://github.com/N-AVTEJ/dashboard)

</div>

---

## Overview

**Ledger** is a comprehensive operations dashboard designed for managing business metrics, orders, customers, products, and reports. Built with **Next.js 16**, **React 19**, and **TypeScript**, it demonstrates modern web development best practices with a focus on performance, accessibility, and user experience.

### Key Features

- 🎨 **Dark-first UI** with custom design tokens and CSS variables
- ♿ **WCAG AA Accessibility** — focus management, ARIA labels, keyboard navigation
- 📱 **Fully Responsive** — mobile drawers, tablet layouts, desktop multitasking
- 📊 **Interactive Charts** — real-time metrics with Recharts
- 🎯 **Advanced Forms** — controlled inputs, toggles, validation, per-section save states
- ⚡ **Server Components** — optimized Next.js App Router architecture
- 🔒 **Type-Safe** — strict TypeScript across the entire codebase
- 📦 **Zero Config** — pre-configured Tailwind CSS v4, icon library, mock data

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Runtime** | Node.js |
| **Language** | TypeScript 5 (strict) |
| **UI Library** | React 19 |
| **Styling** | Tailwind CSS v4 (CSS variables, system fonts) |
| **Charts** | Recharts |
| **Icons** | lucide-react |
| **Code Quality** | ESLint, TypeScript strict mode |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout (html/body/globals.css)
│   ├── globals.css                   # Design tokens, scrollbar, focus, reduced motion
│   └── (dashboard)/
│       ├── layout.tsx                # Dashboard shell (sidebar + topbar)
│       ├── page.tsx                  # Overview page
│       ├── loading.tsx               # Shared loading skeleton
│       ├── error.tsx                 # Shared error boundary
│       ├── orders/
│       │   ├── page.tsx
│       │   ├── loading.tsx
│       │   └── error.tsx
│       ├── customers/
│       ├── products/
│       ├── reports/
│       └── settings/
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx               # Navigation with focus trap
│   │   └── topbar.tsx                # Sticky header, dynamic title
│   ├── dashboard/
│   │   ├── metric-card.tsx           # KPI card component
│   │   ├── metric-grid.tsx           # Responsive grid layout
│   │   └── orders-table.tsx          # Overview table
│   ├── orders/
│   │   └── orders-view.tsx           # Filters, pagination, expand
│   ├── customers/
│   │   └── customers-view.tsx        # Avatar initials, detail panel
│   ├── products/
│   │   └── products-view.tsx         # Stock indicators
│   ├── reports/
│   │   ├── revenue-chart.tsx         # Area chart
│   │   └── reports-table.tsx         # Reports list
│   ├── settings/
│   │   └── settings-form.tsx         # Controlled form
│   └── ui/
│       ├── skeleton.tsx              # Loading states
│       ├── empty-state.tsx           # No data placeholder
│       └── status-badge.tsx          # Status variants
├── lib/
│   ├── mock/
│   │   ├── nav.ts                    # Navigation items
│   │   ├── overview.ts               # Overview metrics
│   │   ├── orders.ts                 # Order data
│   │   ├── customers.ts              # Customer data
│   │   ├── products.ts               # Product catalog
│   │   ├── reports.ts                # Report metrics & chart data
│   │   └── settings.ts               # Settings config
│   └── icon-map.ts                   # Lucide icon registry
└── types/
    └── index.ts                      # Centralized type definitions
```

---

## Route Map

| Route | Page | Purpose |
|-------|------|---------|
| `/` | Overview | KPI cards, recent orders snapshot |
| `/orders` | Orders | Order metrics, filterable table with row expand |
| `/customers` | Customers | Customer metrics, detail panel navigation |
| `/products` | Products | Product catalog, stock-level indicators |
| `/reports` | Reports | Revenue charts, report metrics table |
| `/settings` | Settings | Form with controlled inputs, toggles, per-section save |

---

## Getting Started

### Prerequisites

- **Node.js:** 18.17+ or 19+
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/N-AVTEJ/dashboard.git
cd dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Available Scripts

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Run production build
npm run lint     # Run ESLint
```

---

## Design System

### Color Tokens

All colors are CSS custom properties in `globals.css`. Update once, applies everywhere.

| Token | Value | Usage |
|-------|-------|-------|
| `--color-canvas` | `#0b0f14` | Page background |
| `--color-surface` | `#121821` | Card/panel backgrounds |
| `--color-surface-raised` | `#161e29` | Hover states, expanded rows |
| `--color-border` | `#232c38` | Borders, dividers |
| `--color-border-hover` | `#2d3848` | Elevated borders |
| `--color-ink` | `#e7e9ec` | Primary text |
| `--color-muted` | `#8b95a3` | Secondary text |
| `--color-accent` | `#e8a33d` | Accent highlights (amber) |
| `--color-positive` | `#4fae78` | Success states |
| `--color-negative` | `#d97361` | Error/destructive states |

---

## Responsive Design

| Breakpoint | Behavior |
|------------|----------|
| **Mobile** (<640px) | Sidebar drawer with focus trap, stacked cards, 1-up metrics |
| **Tablet** (640–1280px) | Drawer sidebar, 2-up metrics, table view |
| **Desktop** (≥1280px) | Persistent sidebar, 4-up metrics, full table layout |

---

## Accessibility

**Ledger** meets WCAG 2.1 Level AA standards:

- ✅ Visible focus rings (`outline: 2px solid accent`) on all interactive elements
- ✅ `aria-current="page"` on active navigation links
- ✅ `aria-label` on icon buttons, search inputs, avatars
- ✅ Focus trap + Escape-to-close on mobile drawer
- ✅ `<th scope="col">` on all table headers
- ✅ `role="switch"` with `aria-checked` on toggles
- ✅ `prefers-reduced-motion: reduce` globally respected
- ✅ WCAG AA contrast verification (all text colors on dark canvas)

---

## Data Flow

### Mock Data Architecture

All data is **typed, synchronous mock data** in `src/lib/mock/`. Each module exports **getter functions** (not bare constants), making real API integration seamless:

```typescript
// Current (mock):
export function getOrders(): OrderRow[] {
  return ORDERS_DATA;
}

// Upgrade to real API (one-line change):
export async function getOrders(): Promise<OrderRow[]> {
  const res = await fetch('/api/orders');
  return res.json();
}
```

### Types

All TypeScript interfaces are centralized in `src/types/index.ts` — single source of truth for your data models.

---

## Adding a New Page

Follow this 6-step pattern:

1. **Create page component**
   ```bash
   mkdir -p src/app/(dashboard)/your-page
   touch src/app/(dashboard)/your-page/page.tsx
   ```

2. **Create mock data module**
   ```typescript
   // src/lib/mock/your-page.ts
   export function getYourPageData(): PageData[] { return [...]; }
   ```

3. **Add types**
   ```typescript
   // src/types/index.ts
   export interface PageData { /* ... */ }
   ```

4. **Add navigation item**
   ```typescript
   // src/lib/mock/nav.ts
   // Add entry to NAV_ITEMS
   ```

5. **Register icon**
   ```typescript
   // src/lib/icon-map.ts
   // Add icon mapping
   ```

6. **Add loading & error states**
   ```bash
   touch src/app/(dashboard)/your-page/loading.tsx
   touch src/app/(dashboard)/your-page/error.tsx
   ```

---

## Integration Roadmap

The dashboard is production-ready with mock data. To connect a real backend:

### Phase 1: API Integration
- [ ] Replace mock getter functions with `/api/*` endpoints
- [ ] Add error handling and retry logic
- [ ] Implement request deduplication

### Phase 2: Authentication
- [ ] Add session management
- [ ] Implement protected routes
- [ ] Add sign-out functionality

### Phase 3: Advanced Features
- [ ] Server-side pagination (currently client-side)
- [ ] Search functionality (input exists, logic pending)
- [ ] Form persistence with API submission
- [ ] Real-time updates with WebSockets

---

## Performance

- **Server Components:** Page loads render on server for faster FCP
- **Code Splitting:** Each route is automatically code-split
- **CSS-in-JS:** Tailwind generates only used styles
- **Image Optimization:** Next.js Image for responsive media

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome | Latest 2 versions |
| Firefox | Latest 2 versions |
| Safari | Latest 2 versions |
| Edge | Latest 2 versions |

---

## Development Guidelines

### TypeScript

- Use `strict: true` mode
- Avoid `any` types — use `unknown` and type guards instead
- Co-locate types with usage

### Component Patterns

- Prefer server components when possible
- Use client boundaries sparingly (interactivity only)
- One component per file
- Descriptive component and prop names

### Styling

- Use Tailwind utility classes
- Reference CSS tokens for colors
- Mobile-first responsive design
- Respect `prefers-reduced-motion`

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Support

For issues, questions, or suggestions:

- 📋 [Open an Issue](https://github.com/N-AVTEJ/dashboard/issues)
- 💬 [Start a Discussion](https://github.com/N-AVTEJ/dashboard/discussions)
- 📧 Reach out via GitHub

---

<div align="center">

**Made with ❤️ by the team**

[↑ Back to top](#ledger--operations-dashboard)

</div>
