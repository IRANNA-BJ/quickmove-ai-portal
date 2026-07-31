import { useEffect, useState } from "react";
import API from "../api/customerApi";

function RelocationAnalytics() {
  const [analytics, setAnalytics] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await API.get("/customers");
      const customers = res.data;
      const n = customers.length;
      setTotal(n);

      if (n === 0) {
        setAnalytics([]);
        return;
      }

      const completed = customers.filter(
        (c) => c.status === "Completed"
      ).length;
      const inProgress = customers.filter(
        (c) => c.status === "In Progress"
      ).length;
      const pending = customers.filter(
        (c) => c.status === "Pending"
      ).length;
      const highRisk = customers.filter(
        (c) => c.aiRisk === "High"
      ).length;
      const docMissing = customers.filter(
        (c) => c.documents !== "Complete"
      ).length;

      setAnalytics([
        {
          title: "Completed Moves",
          count: completed,
          percentage: Math.round((completed / n) * 100),
          color: "bg-green-500",
          textColor: "text-green-700",
        },
        {
          title: "In Progress",
          count: inProgress,
          percentage: Math.round((inProgress / n) * 100),
          color: "bg-blue-500",
          textColor: "text-blue-700",
        },
        {
          title: "Pending",
          count: pending,
          percentage: Math.round((pending / n) * 100),
          color: "bg-yellow-500",
          textColor: "text-yellow-700",
        },
        {
          title: "High Risk",
          count: highRisk,
          percentage: Math.round((highRisk / n) * 100),
          color: "bg-red-500",
          textColor: "text-red-700",
        },
        {
          title: "Missing Documents",
          count: docMissing,
          percentage: Math.round((docMissing / n) * 100),
          color: "bg-orange-500",
          textColor: "text-orange-700",
        },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">
            Relocation Analytics
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Live breakdown — {total} total customers
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 bg-gray-100 rounded animate-pulse" />
          ))}
        </div>
      ) : analytics.length === 0 ? (
        <p className="text-gray-400 text-center py-8">
          No data yet. Add customers to see analytics.
        </p>
      ) : (
        <div className="space-y-5">
          {analytics.map((item) => (
            <div key={item.title}>
              <div className="flex justify-between mb-1.5">
                <span className={`font-medium ${item.textColor}`}>
                  {item.title}
                </span>
                <span className="text-gray-600 text-sm">
                  {item.count} customers ({item.percentage}%)
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div
                  className={`${item.color} h-3 rounded-full transition-all duration-700`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RelocationAnalytics;