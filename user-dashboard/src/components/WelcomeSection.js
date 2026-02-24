"use client";

import Link from "next/link";

export default function WelcomeSection() {
  return (
    <div className="bg-[#1e293b] p-6 sm:p-8 rounded-2xl shadow-lg">
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
        Welcome to Home Dashboard
      </h2>

      <p className="text-gray-400 mb-6">
        Track user activity and subscription status with clear, organized
        insights.
      </p>

      <Link
        href="/Analytic"
        className="inline-block bg-indigo-600 hover:bg-indigo-700 
                   text-white font-medium 
                   px-6 py-3 rounded-xl 
                   transition duration-300"
      >
        Go to Users Page →
      </Link>
    </div>
  );
}
