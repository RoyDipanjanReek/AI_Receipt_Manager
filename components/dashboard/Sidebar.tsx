"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FolderOpen, LayoutGrid, ListChecks, Receipt, Settings, WalletCards } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutGrid, href: "/dashboard" },
  { label: "Receipts", icon: Receipt, href: "/receipts" },
  { label: "Expenses", icon: WalletCards, href: "#" },
  { label: "Categories", icon: ListChecks, href: "#" },
  { label: "Analytics", icon: BarChart3, href: "#" },
  { label: "Settings", icon: Settings, href: "#" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-r lg:border-slate-200 lg:bg-white">
      <div className="flex h-full flex-col p-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            ReceiptAI
          </p>
          <p className="mt-1 text-xs text-slate-500">AI Receipt Manager</p>
        </div>

        <nav className="mt-4 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                pathname === item.href || (item.href !== "#" && pathname.startsWith(item.href))
                  ? "bg-emerald-50 text-emerald-800"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
              )}
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
