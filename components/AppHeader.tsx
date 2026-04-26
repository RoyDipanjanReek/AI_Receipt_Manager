"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3 } from "lucide-react";
import { AuthControls } from "@/components/AuthControls";

export function AppHeader() {
  const pathname = usePathname();

  if (pathname === "/" || pathname.startsWith("/dashboard") || pathname.startsWith("/receipts")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-20 py-4">
      <nav className="premium-glass card-shadow flex min-h-16 items-center justify-between rounded-xl border px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-base font-semibold tracking-tight sm:text-lg">
          <span className="rounded-lg bg-primary p-2 text-primary-foreground" aria-hidden="true">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          AI Receipt Manager
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <Link href="/dashboard" className="rounded-lg px-3 py-2 font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            Dashboard
          </Link>
          <AuthControls />
        </div>
      </nav>
    </header>
  );
}
