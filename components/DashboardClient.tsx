"use client";

import { useMemo, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { DollarSign, FileText, Layers3, ReceiptText } from "lucide-react";
import type { ReceiptDocument } from "@/types/receipt";
import { ChartSection } from "@/components/dashboard/ChartSection";
import { Navbar } from "@/components/dashboard/Navbar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { UploadModal } from "@/components/dashboard/UploadModal";

ChartJS.register(ArcElement, Tooltip, Legend);

type DashboardResponse = {
  receipts: ReceiptDocument[];
  pagination: { page: number; limit: number; totalCount: number; totalPages: number };
  analytics: {
    totalSpending: number;
    totalTax: number;
    categoryData: Array<{ label: string; value: number }>;
    monthlyData: Array<{ label: string; value: number }>;
  };
};

type DashboardClientProps = {
  initialData: DashboardResponse;
  userLabel: string;
};

export function DashboardClient({ initialData, userLabel }: DashboardClientProps) {
  const [query, setQuery] = useState({
    search: "",
    category: "All",
    page: 1,
    limit: 9,
    needsReview: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<DashboardResponse>(initialData);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const stats = useMemo(() => {
    const categoryCount = new Set(data.receipts.map((item) => item.category)).size;
    const average = data.receipts.length > 0 ? data.analytics.totalSpending / data.receipts.length : 0;
    return [
      {
        title: "Total Spent",
        value: `$${data.analytics.totalSpending.toFixed(2)}`,
        helper: "Current page receipts",
        icon: DollarSign,
      },
      {
        title: "Receipts Count",
        value: String(data.pagination.totalCount),
        helper: `${data.pagination.totalPages} page(s)`,
        icon: ReceiptText,
      },
      {
        title: "Categories",
        value: String(categoryCount),
        helper: "Detected categories",
        icon: Layers3,
      },
      {
        title: "Avg per Receipt",
        value: `$${average.toFixed(2)}`,
        helper: "Average on current page",
        icon: FileText,
      },
    ];
  }, [data]);

  async function fetchReceipts(nextQuery = query) {
    setIsLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({
        search: nextQuery.search,
        category: nextQuery.category,
        page: String(nextQuery.page),
        limit: String(nextQuery.limit),
      });
      if (nextQuery.needsReview) params.set("needsReview", "true");

      const response = await fetch(`/api/receipts?${params.toString()}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to load receipts.");
      setData(result as DashboardResponse);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Failed to load receipts.");
    } finally {
      setIsLoading(false);
    }
  }

  function formatDate(value: string) {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    // Hydration-safe format: explicit locale + timezone prevents server/client mismatch.
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(parsed);
  }

  return (
    <div className="min-h-screen bg-[#f4f8f5]">
      {/* Layout decision: fixed sidebar + sticky top navbar keeps the primary actions always reachable. */}
      <Sidebar />
      <div className="lg:pl-64">
        <Navbar
          searchValue={query.search}
          onSearchChange={(value) => setQuery((prev) => ({ ...prev, search: value, page: 1 }))}
          onSearchSubmit={() => void fetchReceipts()}
          onOpenUpload={() => setUploadModalOpen(true)}
          userLabel={userLabel}
        />

        <main className="space-y-6 px-4 py-6 sm:px-6">
          <section>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-600">Monitor your receipt pipeline, spending trend, and extraction quality.</p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatsCard key={item.title} title={item.title} value={item.value} helper={item.helper} icon={item.icon} />
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
            <ChartSection monthlyData={data.analytics.monthlyData} />

            <div className="space-y-6">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-semibold text-slate-900">Top Categories</h3>
                <p className="mt-1 text-sm text-slate-600">Breakdown of spending by category.</p>
                <div className="mt-4 h-[220px]">
                  <Doughnut
                    data={{
                      labels: data.analytics.categoryData.map((item) => item.label),
                      datasets: [
                        {
                          data: data.analytics.categoryData.map((item) => item.value),
                          backgroundColor: ["#059669", "#10B981", "#34D399", "#6EE7B7", "#A7F3D0", "#94A3B8"],
                          borderWidth: 0,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { position: "bottom" } },
                    }}
                  />
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-semibold text-slate-900">Recent Activity</h3>
                <p className="mt-1 text-sm text-slate-600">Latest saved receipts from your workspace.</p>
                <div className="mt-4 space-y-3">
                  {data.receipts.slice(0, 6).map((receipt) => (
                    <div key={receipt._id} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-sm font-medium text-slate-900">{receipt.storeName}</p>
                        <p className="text-sm font-semibold text-slate-900">${receipt.total.toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {receipt.category} • {formatDate(receipt.date)}
                      </p>
                    </div>
                  ))}
                  {data.receipts.length === 0 && <p className="text-sm text-slate-500">No recent receipts yet.</p>}
                </div>
              </article>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-600">
                Showing {data.receipts.length} receipt(s). Page {data.pagination.page} of {data.pagination.totalPages}.
              </p>
              <div className="flex gap-2">
                <button
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition-all duration-200 hover:bg-slate-100 disabled:opacity-50"
                  disabled={data.pagination.page <= 1 || isLoading}
                  onClick={() => {
                    const next = { ...query, page: query.page - 1 };
                    setQuery(next);
                    void fetchReceipts(next);
                  }}
                >
                  Previous
                </button>
                <button
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition-all duration-200 hover:bg-slate-100 disabled:opacity-50"
                  disabled={data.pagination.page >= data.pagination.totalPages || isLoading}
                  onClick={() => {
                    const next = { ...query, page: query.page + 1 };
                    setQuery(next);
                    void fetchReceipts(next);
                  }}
                >
                  Next
                </button>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
          </section>
        </main>
      </div>

      <UploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
    </div>
  );
}
