"use client";

import { Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { getNavItems } from "@/lib/mock/nav";

const navItems = getNavItems();

interface TopbarProps {
  onMenuClick: () => void;
}

/** Sticky top header with hamburger, page title, search, and avatar. */
export function Topbar({ onMenuClick }: TopbarProps) {
  const pathname = usePathname();

  /* Derive the page title from the current pathname. */
  const title =
    navItems.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )?.label ?? "Overview";

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/95 px-4 py-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded p-1.5 text-[var(--color-muted)] transition-colors duration-150 hover:text-[var(--color-ink)] lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={20} />
      </button>

      <h1 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h1>

      <div className="ml-auto hidden items-center gap-2 rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 transition-colors duration-150 hover:border-[var(--color-border-hover)] sm:flex">
        <Search size={14} className="text-[var(--color-muted)]" aria-hidden="true" />
        <input
          id="global-search"
          type="text"
          placeholder="Search orders, customers…"
          aria-label="Search orders and customers"
          className="w-48 bg-transparent text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none"
        />
      </div>

      <div
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] font-tabular text-xs font-semibold text-[var(--color-canvas)]"
        role="img"
        aria-label="User avatar"
      >
        AD
      </div>
    </header>
  );
}
