"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { NavItemId } from "@/lib/types";
import { AdSlot } from "@/components/ads/AdSlot";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Sidebar } from "@/components/layout/Sidebar";
import { PanicButton } from "@/components/layout/PanicButton";
import { NAV_ITEMS } from "@/lib/constants/navigation";

interface DashboardLayoutProps {
  children: (activeItem: NavItemId) => ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [activeItem, setActiveItem] = useState<NavItemId>("dilemmas");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeItem);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1">
        <Sidebar
          activeItem={activeItem}
          onNavigate={setActiveItem}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-sm lg:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-muted hover:bg-surface-hover hover:text-foreground lg:hidden"
            aria-label="Open navigation"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="flex-1">
            <h2 className="text-base font-semibold text-foreground">
              {activeNav?.label}
            </h2>
            <p className="text-xs text-muted">{activeNav?.description}</p>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <Link
              href="/blog"
              className="text-xs text-muted hover:text-foreground"
            >
              Blog
            </Link>
            <Link
              href="/about"
              className="text-xs text-muted hover:text-foreground"
            >
              About
            </Link>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span className="text-xs text-muted">All systems operational</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="mx-auto max-w-4xl space-y-6">
            <AdSlot slotKey="leaderboard" format="horizontal" />

            {children(activeItem)}

            <AdSlot slotKey="content" format="rectangle" />
          </div>
        </main>
        </div>

        <PanicButton />
      </div>

      <SiteFooter />
    </div>
  );
}
