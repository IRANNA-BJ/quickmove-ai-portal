import { useState, useEffect } from "react";
import API from "../api/customerApi";

function EditCustomerModal({ customer, onClose, onUpdate }) {
  const [formData, setFormData] = useState({
    name: "",
    from: "",
    to: "",
    assigned: "",
    moveDate: "",
    status: "Pending",
    apartmentAssigned: false,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (customer) {
      setFormData({
        name: customer.name || "",
        from: customer.from || "",
        to: customer.to || "",
        assigned: customer.assigned || "",
        moveDate: customer.moveDate
          ? new Date(customer.moveDate).toISOString().split("T")[0]
          : "",
        status: customer.status || "Pending",
        apartmentAssigned: customer.apartmentAssigned || false,
      });
    }
  }, [customer]);

  if (!customer) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const response = await API.put(`/customers/${customer._id}`, formData);
      onUpdate(response.data);
      onClose();
    } catch (error) {
      console.error("Update Failed", error);
      alert(error.response?.data?.message || "Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[560px] shadow-2xl">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Edit Customer</h2>
            <p className="text-gray-500 text-sm mt-1">
              Risk Score will recalculate automatically after save.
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
              Customer Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Moving From
              </label>
              <input
                name="from"
                value={formData.from}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Moving To
              </label>
              <input
                name="to"
                value={formData.to}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Assigned Employee
            </label>
            <input
              name="assigned"
              value={formData.assigned}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Move Date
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
              Apartment Assigned
            </span>
          </label>

        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mt-4 text-sm text-blue-700">
          🤖 Documents field is managed by the AI Engine and updates automatically based on uploaded files.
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
            onClick={handleUpdate}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Saving…
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}

export default EditCustomerModal;