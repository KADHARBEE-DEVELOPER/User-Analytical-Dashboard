import dashboardData from "@/data/dashboardData";
import StatCard from "@/components/StatCard";
import Link from "next/link";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-12 text-center">
          Analytics Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardData.map((card) => (
            <StatCard key={card.id} {...card} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link href="/PieChart">
            <button className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 transition-all duration-300 text-white px-8 py-3 rounded-xl shadow-lg">
              View Pie Chart →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
