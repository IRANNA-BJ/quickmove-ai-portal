import DashboardLayout from "../layouts/DashboardLayout";
import Topbar from "../components/Topbar";
import ApartmentTable from "../components/apartments/ApartmentTable";

function Apartments() {
  return (
    <DashboardLayout>
      <Topbar />

      <div className="mt-8 mb-6">
        <h1 className="text-5xl font-bold">
          Apartment Management
        </h1>
        <p className="text-gray-500 mt-2 text-lg">
          Manage apartments, buildings, and property assignments.
        </p>
      </div>

      <ApartmentTable />
    </DashboardLayout>
  );
}

export default Apartments;