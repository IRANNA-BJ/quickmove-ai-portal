import { useEffect, useState } from "react";
import API from "../../api/customerApi";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function MonthlyMovesChart() {
  const [data, setData] = useState([]);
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

      const monthlyData = MONTHS.map((month, index) => ({
        month,
        Scheduled: customers.filter((c) => {
          if (!c.moveDate) return false;
          return new Date(c.moveDate).getMonth() === index;
        }).length,
        Completed: customers.filter((c) => {
          if (!c.moveDate) return false;
          return (
            new Date(c.moveDate).getMonth() === index &&
            c.status === "Completed"
          );
        }).length,
      }));

      setData(monthlyData);
    } catch (err) {
      console.error("MonthlyMovesChart error:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3 text-sm">
          <p className="font-bold text-gray-800 mb-1">{label}</p>
          {payload.map((p) => (
            <p key={p.name} style={{ color: p.color }}>
              {p.name}: <span className="font-semibold">{p.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold">Monthly Relocations</h2>
          <p className="text-gray-500 text-sm mt-1">
            Grouped by scheduled move date — {new Date().getFullYear()}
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

      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 gap-3">
          <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading chart data…</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center h-64 gap-3">
          <p className="text-red-500">Failed to load chart data.</p>
          <button
            onClick={fetchData}
            className="text-sm text-blue-600 underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "#6b7280" }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12, fill: "#6b7280" }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: "13px", paddingTop: "12px" }}
            />
            <Bar
              dataKey="Scheduled"
              fill="#3b82f6"
              radius={[6, 6, 0, 0]}
              maxBarSize={40}
            />
            <Bar
              dataKey="Completed"
              fill="#22c55e"
              radius={[6, 6, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default MonthlyMovesChart;