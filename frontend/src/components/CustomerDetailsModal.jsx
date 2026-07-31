function CustomerDetailsModal({
  customer,
  onClose,
  onEdit,
  onDelete,
}) {
  if (!customer) return null;

  const getRiskClass = (risk) => {
    switch (risk) {
      case "High":   return "bg-red-100 text-red-700 border-red-200";
      case "Medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:       return "bg-green-100 text-green-700 border-green-200";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "Critical": return "bg-red-600 text-white";
      case "High":     return "bg-red-100 text-red-700";
      case "Medium":   return "bg-yellow-100 text-yellow-700";
      default:         return "bg-green-100 text-green-700";
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":   return "bg-green-100 text-green-700";
      case "Pending":     return "bg-yellow-100 text-yellow-700";
      case "In Progress": return "bg-blue-100 text-blue-700";
      default:            return "bg-gray-100 text-gray-700";
    }
  };

  const docCompleteness = customer.docCompleteness ?? 0;
  const uploadedDocCount = customer.uploadedDocCount ?? 0;
  const requiredDocCount = customer.requiredDocCount ?? 4;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center border-b p-6 sticky top-0 bg-white rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Customer Details
            </h2>
            <p className="text-gray-500 text-sm mt-0.5">
              {customer.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-2xl font-bold text-gray-400 hover:text-red-600 transition"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">

          {/* AI Risk Banner */}
          <div className={`rounded-xl p-4 border ${getRiskClass(customer.aiRisk)}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-80">AI Risk Level</p>
                <p className="text-3xl font-bold mt-1">
                  {customer.aiRisk === "High" ? "🔴" :
                   customer.aiRisk === "Medium" ? "🟡" : "🟢"}{" "}
                  {customer.aiRisk}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium opacity-80">Risk Score</p>
                <p className="text-3xl font-bold mt-1">
                  {customer.riskScore ?? 0}
                  <span className="text-base font-normal">/100</span>
                </p>
              </div>
              {customer.priority && (
                <span className={`px-3 py-1.5 rounded-full text-sm font-bold ${getPriorityClass(customer.priority)}`}>
                  {customer.priority} Priority
                </span>
              )}
            </div>

            {/* Risk Score Bar */}
            <div className="mt-3">
              <div className="w-full bg-white/50 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    customer.riskScore >= 70
                      ? "bg-red-500"
                      : customer.riskScore >= 35
                      ? "bg-yellow-500"
                      : "bg-green-500"
                  }`}
                  style={{ width: `${Math.min(customer.riskScore, 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Customer Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Customer Name</p>
              <p className="font-semibold text-gray-800">{customer.name}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Assigned To</p>
              <p className="font-semibold text-gray-800">{customer.assigned}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Pickup City</p>
              <p className="font-semibold text-gray-800">{customer.from}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Destination City</p>
              <p className="font-semibold text-gray-800">{customer.to}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Move Date</p>
              <p className="font-semibold text-gray-800">
                {customer.moveDate
                  ? new Date(customer.moveDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "—"}
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Apartment</p>
              <p className={`font-semibold ${customer.apartmentAssigned ? "text-green-600" : "text-red-600"}`}>
                {customer.apartmentAssigned ? "✅ Assigned" : "❌ Not Assigned"}
              </p>
            </div>
          </div>

          {/* Status Row */}
          <div className="flex flex-wrap gap-3">
            <div>
              <p className="text-gray-500 text-xs mb-1">Status</p>
              <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${getStatusClass(customer.status)}`}>
                {customer.status}
              </span>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Documents</p>
              <span className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                customer.documents === "Complete"
                  ? "bg-green-100 text-green-700"
                  : customer.documents === "Partial"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {customer.documents}
              </span>
            </div>
          </div>

          {/* Document Completeness (Tier 3 Enhancement) */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold text-blue-800">Document Completeness</p>
              <p className="text-blue-700 font-bold">
                {uploadedDocCount}/{requiredDocCount} uploaded ({docCompleteness}%)
              </p>
            </div>
            <div className="w-full bg-blue-100 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all ${
                  docCompleteness === 100
                    ? "bg-green-500"
                    : docCompleteness >= 50
                    ? "bg-blue-500"
                    : "bg-red-400"
                }`}
                style={{ width: `${docCompleteness}%` }}
              />
            </div>
            <p className="text-xs text-blue-600 mt-2">
              Required: ID Proof, Lease Copy, Address Proof, Rental Agreement
            </p>
          </div>

          {/* Reason */}
          {customer.reason && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
              <p className="font-semibold text-orange-700 mb-1">🔍 Risk Factors</p>
              <p className="text-gray-700 text-sm">{customer.reason}</p>
            </div>
          )}

          {/* AI Recommendation */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
            <h3 className="font-bold text-indigo-700 mb-2">
              🤖 AI Recommendation
            </h3>
            <p className="text-gray-700 text-sm">
              {customer.recommendation || "No recommendation generated yet."}
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50 rounded-b-2xl">
          <button
            onClick={() => onEdit(customer)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-xl transition font-medium"
          >
            ✏️ Edit
          </button>

          <button
            onClick={() => {
              const ok = window.confirm(
                `Delete ${customer.name}? This will also delete all their documents.`
              );
              if (ok) onDelete(customer._id);
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl transition font-medium"
          >
            🗑️ Delete
          </button>

          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2.5 rounded-xl transition font-medium"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

export default CustomerDetailsModal;