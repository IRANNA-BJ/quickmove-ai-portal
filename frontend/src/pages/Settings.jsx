import DashboardLayout from "../layouts/DashboardLayout";

function Settings() {
  return (
    <DashboardLayout>
      <h1 className="text-5xl font-bold">
        Settings
      </h1>

      <p className="text-gray-500 mt-3">
        Manage your application settings.
      </p>
    </DashboardLayout>
  );
}

export default Settings;