import DashboardLayout from "../layouts/DashboardLayout";
import KPICards from "../components/KPICards";
import CustomerTable from "../components/CustomerTable";
import AIInsights from "../components/AIInsights";
import RelocationAnalytics from "../components/RelocationAnalytics";

function CustomerDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">
          Customer Dashboard
        </h1>

        <KPICards />

        <CustomerTable />

        <AIInsights />

        <RelocationAnalytics />
      </div>
    </DashboardLayout>
  );
}

export default CustomerDashboard;