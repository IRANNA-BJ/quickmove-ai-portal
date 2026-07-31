import DashboardLayout from "../layouts/DashboardLayout";
import Topbar from "../components/Topbar";
import DocumentTable from "../components/documents/DocumentTable";

function Documents() {
  return (
    <DashboardLayout>
      <Topbar />

      <div className="mt-8 mb-6">
        <h1 className="text-4xl font-bold">Customer Documents</h1>
        <p className="text-gray-500 mt-2">
          Upload and manage required documents per customer. Risk score
          updates automatically after each upload.
        </p>
      </div>

      <DocumentTable />
    </DashboardLayout>
  );
}

export default Documents;