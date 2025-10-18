import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { date: "2025-09-01", sales: 400 },
  { date: "2025-09-05", sales: 800 },
  { date: "2025-09-10", sales: 600 },
  { date: "2025-09-15", sales: 1200 },
  { date: "2025-09-20", sales: 900 },
  { date: "2025-09-25", sales: 1500 },
  { date: "2025-09-30", sales: 1800 },
];

export default function Overview() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Total Sales</div>
          <div className="text-2xl font-bold">₹1,98,450</div>
          <div className="text-xs text-green-600">+12% vs last month</div>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Orders</div>
          <div className="text-2xl font-bold">1,254</div>
          <div className="text-xs text-red-600">-3% vs last month</div>
        </div>

        <div className="bg-white p-4 rounded shadow-sm">
          <div className="text-sm text-gray-500">Active Customers</div>
          <div className="text-2xl font-bold">6,342</div>
          <div className="text-xs text-green-600">+8% vs last month</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow-sm h-72 md:h-80">
          <h3 className="font-semibold mb-3">Sales (Last 30 days)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={salesData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#8884d8"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded shadow-sm h-72 md:h-80">
          <h3 className="font-semibold mb-3">Quick actions</h3>
          <div className="space-y-2 text-sm">
            <div>• Review low-stock products</div>
            <div>• Check pending orders</div>
            <div>• View recent customer signups</div>
          </div>
        </div>
      </div>
    </div>
  );
}
