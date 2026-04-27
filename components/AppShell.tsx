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
        "flex min-h-screen w-full flex-col px-0",
      )}
    >
      {children}
    </div>
  );
}
