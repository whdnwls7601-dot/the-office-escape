"use client";

import Link from "next/link";
import type { NavItemId } from "@/lib/types";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { LEGAL_LINKS } from "@/lib/constants/site";
import { AdSlot } from "@/components/ads/AdSlot";

interface SidebarProps {
  activeItem: NavItemId;
  onNavigate: (id: NavItemId) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({
  activeItem,
  onNavigate,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-border bg-sidebar transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-border px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            OE
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground">
              The Office Escape
            </h1>
            <p className="text-xs text-muted">Productivity Suite</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-muted">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? "bg-accent/15 text-foreground"
                    : "text-muted hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                <span className="mt-0.5 text-base" aria-hidden="true">
                  {item.icon}
                </span>
                <span>
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block text-xs opacity-70">
                    {item.description}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-border p-4">
          <p className="px-1 text-xs font-medium uppercase tracking-wider text-muted">
            More
          </p>
          <div className="space-y-1">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="block rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <AdSlot slotKey="sidebar" format="sidebar" className="hidden lg:block" />

          <div className="rounded-lg bg-surface-elevated px-3 py-2.5">
            <p className="text-xs font-medium text-foreground">Boss Key</p>
            <p className="mt-0.5 text-xs text-muted">
              Press <kbd className="rounded bg-surface px-1 py-0.5 font-mono text-[10px]">Space</kbd>{" "}
              twice or use the Panic button
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
