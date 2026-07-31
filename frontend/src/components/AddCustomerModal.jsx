import { useState } from "react";

function AddCustomerModal({ onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    from: "",
    to: "",
    assigned: "",
    moveDate: "",
    apartmentAssigned: false,
    status: "Pending",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.from ||
      !formData.to ||
      !formData.assigned ||
      !formData.moveDate
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      // Note: do NOT send 'documents' — AI Risk Engine sets it automatically
      await onAdd(formData);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[560px] shadow-2xl">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Add New Customer</h2>
            <p className="text-gray-500 text-sm mt-1">
              AI Risk Score will be calculated automatically.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 text-2xl font-bold"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Customer Name *
            </label>
            <input
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Moving From *
              </label>
              <input
                name="from"
                placeholder="e.g. Mumbai"
                value={formData.from}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Moving To *
              </label>
              <input
                name="to"
                placeholder="e.g. Bengaluru"
                value={formData.to}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Assigned Employee *
            </label>
            <input
              name="assigned"
              placeholder="e.g. Arjun Kumar"
              value={formData.assigned}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Move Date *
            </label>
            <input
              type="date"
              name="moveDate"
              value={formData.moveDate}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="apartmentAssigned"
              checked={formData.apartmentAssigned}
              onChange={handleChange}
              className="h-4 w-4 accent-blue-600"
            />
            <span className="font-medium text-gray-700">
              Apartment Already Assigned
            </span>
          </label>

        </div>

        {/* Info Box */}
        <div className="mt-4 bg-blue-50 border border-blue-100 rounded-lg p-3 text-sm text-blue-700">
          🤖 AI Risk Engine will automatically calculate Risk Score, Priority, and Recommendation based on move date, apartment assignment, and documents.
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            disabled={loading}
            className="border border-gray-200 px-6 py-2.5 rounded-xl hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Adding…
              </>
            ) : (
              "Add Customer"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddCustomerModal;