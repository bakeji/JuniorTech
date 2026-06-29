"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

interface DashboardShellProps {
  children: React.ReactNode;
  navItems: NavItem[];
  title: string;
  userLabel: string;
  userSub: string;
  userAvatar: string;
  accentColor?: string;
}

export default function DashboardShell({
  children,
  navItems,
  title,
  userLabel,
  userSub,
  userAvatar,
  accentColor = "#2B7FE8",
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex" style={{ background: "#09111f", color: "#e2e8f0" }}>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "#0d1a2e", borderRight: "1px solid rgba(43,127,232,0.12)" }}
      >
        {/* Logo area */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b" style={{ borderColor: "rgba(43,127,232,0.12)" }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm" style={{ background: accentColor, color: "#09111f" }}>
            JT
          </div>
          <div>
            <p className="font-bold text-white text-sm leading-none">JuniorTech</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(148,163,184,0.6)", fontFamily: "monospace" }}>{title}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map(({ href, label, icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{
                  background: active ? `${accentColor}18` : "transparent",
                  color: active ? accentColor : "rgba(148,163,184,0.75)",
                  borderLeft: active ? `2px solid ${accentColor}` : "2px solid transparent",
                }}
              >
                <span className="text-base w-5 text-center">{icon}</span>
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User card */}
        <div className="px-3 pb-5">
          <div className="flex items-center gap-3 px-3 py-3 rounded-lg" style={{ background: "rgba(43,127,232,0.07)", border: "1px solid rgba(43,127,232,0.12)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
              style={{ background: `${accentColor}25`, color: accentColor, border: `1px solid ${accentColor}40` }}>
              {userAvatar}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{userLabel}</p>
              <p className="text-xs truncate" style={{ color: "rgba(148,163,184,0.5)" }}>{userSub}</p>
            </div>
          </div>
          <Link href="/" className="flex items-center gap-2 px-3 py-2 mt-2 text-xs rounded-lg transition-colors"
            style={{ color: "rgba(148,163,184,0.5)" }}>
            <span>←</span> Back to site
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex items-center justify-between px-6 h-14"
          style={{ background: "rgba(9,17,31,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid rgba(43,127,232,0.1)" }}>
          <button className="lg:hidden p-1.5 rounded-md" style={{ color: "#94a3b8" }} onClick={() => setSidebarOpen(true)}>
            <span className="block w-5 h-0.5 bg-current mb-1" />
            <span className="block w-5 h-0.5 bg-current mb-1" />
            <span className="block w-5 h-0.5 bg-current" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-xs" style={{ color: "rgba(148,163,184,0.6)" }}>Online</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
