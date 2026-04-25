"use client";

import { CategoryScale, Chart as ChartJS, Filler, Legend, LineElement, PointElement, Tooltip, LinearScale } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

type ChartSectionProps = {
  monthlyData: Array<{ label: string; value: number }>;
};

export function ChartSection({ monthlyData }: ChartSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-slate-900">Spending Over Time</h3>
      <p className="mt-1 text-sm text-slate-600">Track how your total spend changes across recent months.</p>
      <div className="mt-4">
        <Line
          data={{
            labels: monthlyData.map((item) => item.label),
            datasets: [
              {
                label: "Spent ($)",
                data: monthlyData.map((item) => item.value),
                borderColor: "rgb(5, 150, 105)",
                backgroundColor: "rgba(16, 185, 129, 0.18)",
                fill: true,
                tension: 0.35,
              },
            ],
          }}
          options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: "rgba(148, 163, 184, 0.15)" } },
              y: { grid: { color: "rgba(148, 163, 184, 0.15)" } },
            },
          }}
        />
      </div>
    </section>
  );
}
