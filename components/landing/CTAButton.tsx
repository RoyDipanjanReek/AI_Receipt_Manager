import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CTAButtonProps = {
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function CTAButton({ children, variant = "primary", className }: CTAButtonProps) {
  if (variant === "ghost") {
    return (
      <Button
        variant="outline"
        className={cn(
          "h-11 rounded-2xl border-slate-300 bg-white/90 px-6 text-[15px] font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-slate-900 hover:shadow-sm",
          className,
        )}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      className={cn(
        "h-11 rounded-2xl bg-emerald-600 px-6 text-[15px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.01] hover:bg-emerald-500",
        className,
      )}
    >
      {children}
    </Button>
  );
}
