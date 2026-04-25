"use client";

import { cn } from "@/lib/utils";

type TabsProps = {
  value: string;
  onChange: (value: string) => void;
  tabs: Array<{ label: string; value: string }>;
};

export function Tabs({ value, onChange, tabs }: TabsProps) {
  return (
    <div className="inline-flex rounded-xl border bg-white p-1 shadow-sm">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChange(tab.value)}
          className={cn(
            "rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
            value === tab.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
