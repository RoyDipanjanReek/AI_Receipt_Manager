import { cn } from "@/lib/utils";

type StatsCardProps = {
  label: string;
  value: string;
  delta: string;
  trendUp?: boolean;
  className?: string;
};

export function StatsCard({ label, value, delta, trendUp = true, className }: StatsCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-sm",
        className,
      )}
    >
      <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className={cn("mt-1 text-xs font-medium", trendUp ? "text-emerald-600" : "text-amber-600")}>{delta}</p>
    </div>
  );
}
