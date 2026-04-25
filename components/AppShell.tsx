"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <div
      className={cn(
        "flex min-h-screen w-full flex-col",
        isHome || isDashboard ? "px-0" : "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8",
      )}
    >
      {children}
    </div>
  );
}
