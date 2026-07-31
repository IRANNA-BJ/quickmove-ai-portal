import DashboardLayout from "../layouts/DashboardLayout";
import KPICards from "../components/KPICards";
import CustomerTable from "../components/CustomerTable";
import AIInsights from "../components/AIInsights";
import RelocationAnalytics from "../components/RelocationAnalytics";

function OperationsDashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-8">
        Dashboard Overview
      </h1>

      <KPICards />

      <CustomerTable />

      <AIInsights />

      <RelocationAnalytics />

    </DashboardLayout>
  );
}

export default OperationsDashboard;