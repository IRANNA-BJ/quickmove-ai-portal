import DashboardLayout from "../layouts/DashboardLayout";

function Vendors() {
  return (
    <DashboardLayout>
      <h1 className="text-5xl font-bold">
        Vendor Management
      </h1>

      <p className="text-gray-500 mt-3">
        Manage packers, movers, transport, and service vendors.
      </p>
    </DashboardLayout>
  );
}

export default Vendors;