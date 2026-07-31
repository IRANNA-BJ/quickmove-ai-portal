import { useState, useEffect } from "react";
import CustomerDetailsModal from "./CustomerDetailsModal";
import AddCustomerModal from "./AddCustomerModal";
import EditCustomerModal from "./EditCustomerModal";
import API from "../api/customerApi";

function CustomerTable({ onDataChange }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Fetch Customers
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await API.get("/customers");
      setCustomers(response.data);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  // Add Customer
  const handleAddCustomer = async (newCustomer) => {
    try {
      const response = await API.post("/customers", newCustomer);
      setCustomers((prev) => [...prev, response.data]);
      setShowAddModal(false);
      // Notify dashboard to refresh stats/charts
      if (onDataChange) onDataChange();
    } catch (error) {
      console.error("Add customer failed:", error);
      alert(error.response?.data?.message || "Failed to add customer.");
    }
  };

  // Update Customer
  const handleUpdateCustomer = (updatedCustomer) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c._id === updatedCustomer._id ? updatedCustomer : c
      )
    );
    setEditingCustomer(null);
    // Notify dashboard to refresh stats/charts
    if (onDataChange) onDataChange();
  };

  // Delete Customer
  const handleDeleteCustomer = async (customerId) => {
    try {
      await API.delete(`/customers/${customerId}`);
      setCustomers((prev) => prev.filter((c) => c._id !== customerId));
      setSelectedCustomer(null);
      // Notify dashboard to refresh stats/charts
      if (onDataChange) onDataChange();
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  // Search & Filter
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = customer.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Status Badge
  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":   return "bg-green-100 text-green-700";
      case "Pending":     return "bg-yellow-100 text-yellow-700";
      case "In Progress": return "bg-blue-100 text-blue-700";
      default:            return "bg-gray-100 text-gray-700";
    }
  };

  // Risk Badge
  const getRiskBadge = (risk) => {
    switch (risk) {
      case "High":   return "bg-red-100 text-red-700";
      case "Medium": return "bg-yellow-100 text-yellow-700";
      case "Low":    return "bg-green-100 text-green-700";
      default:       return "bg-gray-100 text-gray-700";
    }
  };

  // Document Badge
  const getDocumentBadge = (document) => {
    switch (document) {
      case "Complete": return "bg-green-100 text-green-700";
      case "Partial":  return "bg-yellow-100 text-yellow-700";
      case "Missing":  return "bg-red-100 text-red-700";
      default:         return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold">Active Relocations</h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            + Add Customer
          </button>
        </div>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Customer Table */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="text-left py-3 px-2 text-gray-600 font-semibold">Customer</th>
              <th className="text-left px-2 text-gray-600 font-semibold">From</th>
              <th className="text-left px-2 text-gray-600 font-semibold">To</th>
              <th className="text-left px-2 text-gray-600 font-semibold">Status</th>
              <th className="text-left px-2 text-gray-600 font-semibold">Documents</th>
              <th className="text-left px-2 text-gray-600 font-semibold">AI Risk</th>
              <th className="text-left px-2 text-gray-600 font-semibold">Assigned To</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr
                  key={customer._id}
                  onClick={() => setSelectedCustomer(customer)}
                  className="border-b hover:bg-slate-50 cursor-pointer transition"
                >
                  <td className="py-4 px-2 font-medium">{customer.name}</td>
                  <td className="px-2">{customer.from}</td>
                  <td className="px-2">{customer.to}</td>
                  <td className="px-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(customer.status)}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDocumentBadge(customer.documents)}`}>
                      {customer.uploadedDocCount ?? 0}/{customer.requiredDocCount ?? 4}
                    </span>
                  </td>
                  <td className="px-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getRiskBadge(customer.aiRisk)}`}>
                      {customer.aiRisk} ({customer.riskScore ?? 0})
                    </span>
                  </td>
                  <td className="px-2">{customer.assigned}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-12 text-gray-400">
                  {customers.length === 0
                    ? "No customers yet. Click + Add Customer to get started."
                    : "No customers match your search."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Customer Details Modal */}
      <CustomerDetailsModal
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        onEdit={(customer) => {
          setEditingCustomer(customer);
          setSelectedCustomer(null);
        }}
        onDelete={handleDeleteCustomer}
      />

      {/* Add Customer Modal */}
      {showAddModal && (
        <AddCustomerModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCustomer}
        />
      )}

      {/* Edit Customer Modal */}
      <EditCustomerModal
        customer={editingCustomer}
        onClose={() => setEditingCustomer(null)}
        onUpdate={handleUpdateCustomer}
      />
    </div>
  );
}

export default CustomerTable;