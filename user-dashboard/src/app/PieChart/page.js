"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Link from "next/link";
import dashboardData from "@/data/dashboardData";

const COLORS = ["#22c55e", "#ef4444", "#6366f1", "#facc15"];

export default function PieChartPage() {
  // Convert dashboard JSON into chart format
  const data = dashboardData.map((item) => ({
    name: item.title,
    value: item.value,
  }));

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-10 text-center">
        User Distribution Pie Chart
      </h1>

      <div className="w-full max-w-2xl h-[350px] sm:h-[400px] md:h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius="80%"
              dataKey="value"
              label
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <Link href="/Analytic" className="mt-10">
        <button className="bg-indigo-600 px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
          Back to Dashboard
        </button>
      </Link>
    </div>
  );
}
