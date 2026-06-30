"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getNavItems } from "@/lib/mock/nav";
import { iconMap } from "@/lib/icon-map";
import { X } from "lucide-react";

const navItems = getNavItems();

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

/** Primary sidebar navigation with mobile drawer, focus trap, and Escape-to-close. */
export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const asideRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  /** Determine active state — "/" matches overview, others match by prefix. */
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  /** Trap focus within the sidebar when the mobile drawer is open. */
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !asideRef.current) return;

      const focusable = asideRef.current.querySelectorAll<HTMLElement>(
        'a, button, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!open) return;

    /* Remember which element opened the drawer so we can return focus. */
    triggerRef.current = document.activeElement as HTMLElement;

    /* Focus the close button inside the drawer. */
    const closeBtn = asideRef.current?.querySelector<HTMLElement>(
      "[data-sidebar-close]"
    );
    closeBtn?.focus();

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  /* Return focus to the trigger element when the drawer closes. */
  useEffect(() => {
    if (!open && triggerRef.current) {
      triggerRef.current.focus();
      triggerRef.current = null;
    }
  }, [open]);

  return (
    <>
      {/* Mobile scrim overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        ref={asideRef}
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Primary navigation"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-5">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-semibold tracking-tight">
              Ledger
            </span>
            <span className="font-tabular text-[10px] text-[var(--color-muted)]">
              v1.0
            </span>
          </div>
          <button
            type="button"
            data-sidebar-close
            onClick={onClose}
            className="rounded p-1 text-[var(--color-muted)] transition-colors duration-150 hover:text-[var(--color-ink)] lg:hidden"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-0.5" role="list">
            {navItems.map((item, index) => {
              const Icon = iconMap[item.icon];
              const active = isActive(item.href);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      if (open) onClose();
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`group flex w-full items-center gap-3 rounded px-3 py-2 text-sm transition-colors duration-150 ${
                      active
                        ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                        : "text-[var(--color-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <span className="font-tabular w-5 text-[10px] text-[var(--color-muted)] group-hover:text-inherit">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon size={16} strokeWidth={1.75} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-[var(--color-border)] px-5 py-4">
          <p className="text-xs text-[var(--color-muted)]">
            Signed in as{" "}
            <span className="font-tabular text-[var(--color-ink)]">
              admin@ledger.co
            </span>
          </p>
        </div>
      </aside>
    </>
  );
}
