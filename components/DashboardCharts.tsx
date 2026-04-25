"use client";

import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  PointElement,
  Tooltip,
  LinearScale,
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

type DashboardChartsProps = {
  monthlyData: Array<{ label: string; value: number }>;
  categoryData: Array<{ label: string; value: number }>;
};

export function DashboardCharts({ monthlyData, categoryData }: DashboardChartsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Spending</CardTitle>
        </CardHeader>
        <CardContent>
          <Line
            data={{
              labels: monthlyData.map((item) => item.label),
              datasets: [
                {
                  label: "Amount ($)",
                  data: monthlyData.map((item) => item.value),
                  borderColor: "rgb(5, 150, 105)",
                  backgroundColor: "rgb(16, 185, 129)",
                  tension: 0.3,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { position: "top" } },
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Category Split</CardTitle>
        </CardHeader>
        <CardContent>
          <Doughnut
            data={{
              labels: categoryData.map((item) => item.label),
              datasets: [
                {
                  data: categoryData.map((item) => item.value),
                  backgroundColor: ["#059669", "#10B981", "#34D399", "#6EE7B7", "#A7F3D0", "#94A3B8"],
                },
              ],
            }}
            options={{ responsive: true, plugins: { legend: { position: "bottom" } } }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
