import { BarChart3, ReceiptText, Sparkles } from "lucide-react";
import { StatsCard } from "@/components/landing/StatsCard";

export function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] rounded-[28px] border border-slate-200 bg-white/95 p-5 shadow-[0_20px_80px_-45px_rgba(17,24,39,0.55)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1">
      <div className="grid gap-3 sm:grid-cols-2">
        <StatsCard label="Monthly spend" value="$12,480" delta="+11.4% vs last month" />
        <StatsCard label="Auto-categorized" value="94.1%" delta="2,341 receipts processed" />
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <BarChart3 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            Expense trend
          </p>
          <span className="text-xs text-slate-500">Last 30 days</span>
        </div>

        {/* Hand-crafted bars mimic a compact dashboard chart without chart dependencies */}
        <div className="mt-4 flex h-28 items-end gap-2">
          {[28, 52, 38, 62, 47, 76, 58, 69, 74, 64, 81, 72].map((height, index) => (
            <div
              key={height + index}
              className="w-full rounded-full bg-gradient-to-t from-emerald-600 to-emerald-400"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="flex items-center gap-2 text-xs font-medium text-slate-900">
            <ReceiptText className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            Avg extract time
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">2.3 sec</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="flex items-center gap-2 text-xs font-medium text-slate-900">
            <Sparkles className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            OCR confidence
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">98.2%</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-900">Export ready</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">CSV, PDF, JSON</p>
        </div>
      </div>
    </div>
  );
}
