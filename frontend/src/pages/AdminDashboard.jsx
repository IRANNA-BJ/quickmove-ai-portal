import { useEffect, useState, useCallback } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import Topbar from "../components/Topbar";
import KPICards from "../components/KPICards";
import CustomerTable from "../components/CustomerTable";
import AIInsights from "../components/AIInsights";
import MonthlyMovesChart from "../components/charts/MonthlyMovesChart";
import StatusPieChart from "../components/charts/StatusPieChart";
import RelocationAnalytics from "../components/RelocationAnalytics";
import API from "../api/customerApi";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  // Increment this to force child components to re-fetch
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  useEffect(() => {
    fetchStats();
  }, [refreshKey]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await API.get("/customers/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ emoji, label, value, sub, border }) => (
    <div className={`bg-white/20 rounded-xl p-5 border ${border || "border-white/10"}`}>
      <h3 className="text-lg font-medium">
        {emoji} {label}
      </h3>
      <p className="text-4xl font-bold mt-3">
        {loading ? (
          <span className="inline-block h-8 w-16 bg-white/20 rounded animate-pulse" />
        ) : (
          value ?? 0
        )}
      </p>
      <p className="text-sm mt-2 text-blue-100">{sub}</p>
    </div>
  );

  return (
    <DashboardLayout>
      {/* Top Navigation */}
      <Topbar key={`topbar-${refreshKey}`} />

      {/* Dashboard Title */}
      <div className="mt-8 mb-8">
        <h1 className="text-5xl font-bold">AI Operations Dashboard</h1>
        <p className="text-gray-500 mt-2 text-lg">
          Intelligent Relocation Management &amp; Risk Monitoring
        </p>
      </div>

      {/* ===========================
          AI OPERATIONS CENTER
      ============================ */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl shadow-xl p-8 text-white mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">AI Operations Center</h2>
            <p className="mt-2 text-blue-100">
              Real-time relocation risk analysis powered by live MongoDB data.
            </p>
          </div>
          <div className="text-right">
            <p className="text-blue-100">AI Status</p>
            <div className="flex items-center gap-2 justify-end mt-1">
              <span className="h-3 w-3 rounded-full bg-green-400 animate-pulse" />
              <h3 className="text-2xl font-bold">ACTIVE</h3>
            </div>
            {!loading && stats && (
              <p className="text-blue-200 text-sm mt-1">
                {stats.totalCustomers} customers monitored
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <StatCard
            emoji="🔴"
            label="High Risk"
            value={stats?.highRisk}
            sub="Immediate attention required"
            border="border-red-400/30"
          />
          <StatCard
            emoji="🟡"
            label="Medium Risk"
            value={stats?.mediumRisk}
            sub="Monitor relocation progress"
            border="border-yellow-400/30"
          />
          <StatCard
            emoji="🟢"
            label="Low Risk"
            value={stats?.lowRisk}
            sub="Ready for relocation"
            border="border-green-400/30"
          />
          <StatCard
            emoji="⚠️"
            label="AI Alerts"
            value={stats?.aiAlerts}
            sub="High risk + urgent moves"
            border="border-orange-400/30"
          />
        </div>

        {/* Live Metrics Row */}
        {!loading && stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20">
            <div className="text-center">
              <p className="text-3xl font-bold">{stats.upcomingMoves}</p>
              <p className="text-blue-200 text-sm mt-1">Moves this week</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">{stats.missingDocs}</p>
              <p className="text-blue-200 text-sm mt-1">Missing documents</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">{stats.inProgress}</p>
              <p className="text-blue-200 text-sm mt-1">In progress</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">{stats.completed}</p>
              <p className="text-blue-200 text-sm mt-1">Completed</p>
            </div>
          </div>
        )}
      </div>

      {/* KPI Cards — re-renders when refreshKey changes */}
      <KPICards key={`kpi-${refreshKey}`} />

      {/* Customer Table — calls triggerRefresh after add/update/delete */}
      <div className="mt-8">
        <CustomerTable onDataChange={triggerRefresh} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <MonthlyMovesChart key={`monthly-${refreshKey}`} />
        <StatusPieChart key={`pie-${refreshKey}`} />
      </div>

      {/* AI Insights */}
      <div className="mt-8">
        <AIInsights key={`insights-${refreshKey}`} />
      </div>

      {/* Relocation Analytics */}
      <RelocationAnalytics key={`analytics-${refreshKey}`} />

      {/* AI Recommendations */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mt-8 mb-8">
        <h2 className="text-3xl font-bold mb-2">AI Recommendations</h2>
        <p className="text-gray-500 mb-6">
          Based on current customer risk scores in MongoDB.
        </p>
        <div className="space-y-5">
          <div className="border-l-4 border-red-500 bg-red-50 p-5 rounded-lg">
            <h3 className="font-bold text-red-700">
              🔴 High Risk Customers ({loading ? "…" : stats?.highRisk ?? 0})
            </h3>
            <p className="text-gray-700 mt-2">
              Customers with move dates within 3 days, missing documents, and no
              apartment assigned score highest risk. Contact these customers
              immediately and resolve blockers.
            </p>
          </div>
          <div className="border-l-4 border-yellow-500 bg-yellow-50 p-5 rounded-lg">
            <h3 className="font-bold text-yellow-700">
              🟡 Medium Risk ({loading ? "…" : stats?.mediumRisk ?? 0}) &amp;
              Missing Documents ({loading ? "…" : stats?.missingDocs ?? 0})
            </h3>
            <p className="text-gray-700 mt-2">
              Apartment assignment or document verification is pending. Complete
              these tasks before scheduling packing and transport.
            </p>
          </div>
          <div className="border-l-4 border-blue-500 bg-blue-50 p-5 rounded-lg">
            <h3 className="font-bold text-blue-700">
              📅 Upcoming Moves This Week ({loading ? "…" : stats?.upcomingMoves ?? 0})
            </h3>
            <p className="text-gray-700 mt-2">
              Relocations scheduled within the next 7 days. Verify all logistics,
              documents, and apartment readiness now.
            </p>
          </div>
          <div className="border-l-4 border-green-500 bg-green-50 p-5 rounded-lg">
            <h3 className="font-bold text-green-700">
              🟢 Low Risk — Ready ({loading ? "…" : stats?.lowRisk ?? 0})
            </h3>
            <p className="text-gray-700 mt-2">
              Customer profile complete — confirmed apartment, verified documents,
              sufficient time before move date. AI recommends proceeding with
              relocation planning.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;