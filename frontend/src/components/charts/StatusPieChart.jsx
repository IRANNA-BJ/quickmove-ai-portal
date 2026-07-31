import { useEffect, useState } from "react";
import API from "../../api/customerApi";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const STATUS_COLORS = {
  "In Progress": "#3b82f6",
  "Completed":   "#22c55e",
  "Pending":     "#f59e0b",
};

const RISK_COLORS = {
  "High":   "#ef4444",
  "Medium": "#f59e0b",
  "Low":    "#22c55e",
};

function StatusPieChart() {
  const [statusData, setStatusData] = useState([]);
  const [riskData, setRiskData] = useState([]);
  const [activeTab, setActiveTab] = useState("status");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(false);
      const res = await API.get("/customers");
      const customers = res.data;

      const statusChart = [
        {
          name: "In Progress",
          value: customers.filter((c) => c.status === "In Progress").length,
        },
        {
          name: "Completed",
          value: customers.filter((c) => c.status === "Completed").length,
        },
        {
          name: "Pending",
          value: customers.filter((c) => c.status === "Pending").length,
        },
      ].filter((d) => d.value > 0);

      const riskChart = [
        {
          name: "High",
          value: customers.filter((c) => c.aiRisk === "High").length,
        },
        {
          name: "Medium",
          value: customers.filter((c) => c.aiRisk === "Medium").length,
        },
        {
          name: "Low",
          value: customers.filter((c) => c.aiRisk === "Low").length,
        },
      ].filter((d) => d.value > 0);

      setStatusData(statusChart);
      setRiskData(riskChart);
    } catch (err) {
      console.error("StatusPieChart error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const currentData = activeTab === "status" ? statusData : riskData;
  const colorMap = activeTab === "status" ? STATUS_COLORS : RISK_COLORS;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const total = currentData.reduce((a, b) => a + b.value, 0);
      const pct = total > 0
        ? Math.round((payload[0].value / total) * 100)
        : 0;
      return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-sm">
          <p className="font-bold" style={{ color: payload[0].payload.fill }}>
            {payload[0].name}
          </p>
          <p className="text-gray-700">
            Count: <span className="font-semibold">{payload[0].value}</span>
          </p>
          <p className="text-gray-700">
            Share: <span className="font-semibold">{pct}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold">Distribution</h2>
          <p className="text-gray-500 text-sm mt-1">
            Live customer breakdown from MongoDB
          </p>
        </div>
        {!loading && !error && (
          <button
            onClick={fetchData}
            className="text-xs text-blue-600 border border-blue-200 rounded-lg px-3 py-1 hover:bg-blue-50 transition"
          >
            Refresh
          </button>
        )}
      </div>

      {/* Tab Toggle */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveTab("status")}
          className={`text-sm px-4 py-1.5 rounded-full font-medium transition ${
            activeTab === "status"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          By Status
        </button>
        <button
          onClick={() => setActiveTab("risk")}
          className={`text-sm px-4 py-1.5 rounded-full font-medium transition ${
            activeTab === "risk"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          By Risk Level
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 gap-3">
          <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading chart data…</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center h-64 gap-3">
          <p className="text-red-500">Failed to load chart data.</p>
          <button onClick={fetchData} className="text-sm text-blue-600 underline">
            Try again
          </button>
        </div>
      ) : currentData.length === 0 ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-400">No customers yet. Add some to see data.</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={currentData}
              dataKey="value"
              outerRadius={100}
              innerRadius={40}
              paddingAngle={3}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
              labelLine={false}
            >
              {currentData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={colorMap[entry.name] || "#94a3b8"}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: "13px", paddingTop: "8px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default StatusPieChart;