import { useEffect, useState } from "react";
import API from "../api/customerApi";
import {
  FaRobot,
  FaCheckCircle,
  FaExclamationTriangle,
  FaClock,
  FaTruck,
  FaFire,
  FaFileAlt,
} from "react-icons/fa";

function AIInsights() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await API.get("/customers/stats");
      setStats(res.data);
    } catch (err) {
      console.error("AIInsights fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case "High":
        return "text-red-600 bg-red-50 border-red-200";
      case "Medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default:
        return "text-green-600 bg-green-50 border-green-200";
    }
  };

  const formatMoveDate = (date) => {
    const d = new Date(date);
    const today = new Date();
    const diff = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
    if (diff <= 0) return "Today";
    if (diff === 1) return "Tomorrow";
    return `In ${diff} days`;
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaRobot className="text-3xl text-blue-600" />
        <div>
          <h2 className="text-2xl font-bold">AI Insights</h2>
          <p className="text-gray-500 text-sm">
            Live analysis from MongoDB
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-12 bg-gray-100 rounded-lg animate-pulse"
            />
          ))}
        </div>
      ) : !stats ? (
        <p className="text-gray-500">Failed to load insights.</p>
      ) : (
        <div className="space-y-6">

          {/* ── Summary Stats ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-center">
              <FaExclamationTriangle className="text-red-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-red-600">{stats.missingDocs}</p>
              <p className="text-xs text-gray-600">Missing Docs</p>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-xl p-3 text-center">
              <FaCheckCircle className="text-green-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              <p className="text-xs text-gray-600">Completed</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-center">
              <FaClock className="text-blue-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
              <p className="text-xs text-gray-600">In Progress</p>
            </div>
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 text-center">
              <FaTruck className="text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-orange-600">{stats.upcomingMoves}</p>
              <p className="text-xs text-gray-600">Moves This Week</p>
            </div>
          </div>

          {/* ── Top High Risk Customers ── */}
          {stats.topHighRisk && stats.topHighRisk.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FaFire className="text-red-500" />
                <h3 className="font-bold text-gray-800">
                  Top High Risk Customers
                </h3>
              </div>
              <div className="space-y-2">
                {stats.topHighRisk.map((customer) => (
                  <div
                    key={customer._id}
                    className={`flex items-start justify-between border rounded-lg p-3 ${getRiskColor(
                      customer.aiRisk || "High"
                    )}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{customer.name}</p>
                        <span className="text-xs font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">
                          Score: {customer.riskScore}
                        </span>
                        {customer.priority && (
                          <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                            {customer.priority}
                          </span>
                        )}
                      </div>
                      {customer.reason && (
                        <p className="text-xs text-gray-600 mt-1">
                          {customer.reason}
                        </p>
                      )}
                      {customer.recommendation && (
                        <p className="text-xs mt-1 italic">
                          {customer.recommendation}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Upcoming Moves ── */}
          {stats.upcomingMovesList && stats.upcomingMovesList.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FaTruck className="text-blue-500" />
                <h3 className="font-bold text-gray-800">
                  Upcoming Moves (Next 7 Days)
                </h3>
              </div>
              <div className="space-y-2">
                {stats.upcomingMovesList.map((customer) => (
                  <div
                    key={customer._id}
                    className="flex items-center justify-between border rounded-lg p-3 bg-blue-50 border-blue-100"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {customer.name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {customer.from} → {customer.to}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-blue-700">
                        {formatMoveDate(customer.moveDate)}
                      </p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          customer.aiRisk === "High"
                            ? "bg-red-100 text-red-700"
                            : customer.aiRisk === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {customer.aiRisk} Risk
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Missing Documents Alert ── */}
          {stats.missingDocs > 0 && (
            <div className="flex items-center gap-3 border border-red-200 bg-red-50 rounded-lg p-4">
              <FaFileAlt className="text-red-500 text-xl flex-shrink-0" />
              <p className="text-gray-700">
                <span className="font-bold text-red-600">
                  {stats.missingDocs} customer(s)
                </span>{" "}
                have incomplete documents. Review each customer's
                required document list and follow up.
              </p>
            </div>
          )}

          {/* ── All Green State ── */}
          {stats.highRisk === 0 &&
            stats.missingDocs === 0 &&
            stats.upcomingMoves === 0 && (
              <div className="flex items-center gap-3 border border-green-200 bg-green-50 rounded-lg p-4">
                <FaCheckCircle className="text-green-500 text-xl" />
                <p className="text-green-700 font-medium">
                  No immediate actions required. All relocations are on track.
                </p>
              </div>
            )}

        </div>
      )}
    </div>
  );
}

export default AIInsights;