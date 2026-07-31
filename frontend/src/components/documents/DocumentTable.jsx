import { useEffect, useState } from "react";
import documentAPI from "../../api/documentApi";
import customerAPI from "../../api/customerApi";
import UploadDocumentModal from "./UploadDocumentModal";

function DocumentTable() {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [loadingDocs, setLoadingDocs] = useState(false);

  // Load all customers for the dropdown
  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoadingCustomers(true);
      const res = await customerAPI.get("/customers");
      setCustomers(res.data);
      // Auto-select first customer if any
      if (res.data.length > 0) {
        setSelectedCustomerId(res.data[0]._id);
        setSelectedCustomer(res.data[0]);
      }
    } catch (err) {
      console.error("Failed to load customers:", err);
    } finally {
      setLoadingCustomers(false);
    }
  };

  // Load documents whenever selected customer changes
  useEffect(() => {
    if (selectedCustomerId) {
      loadDocuments();
    }
  }, [selectedCustomerId]);

  const loadDocuments = async () => {
    if (!selectedCustomerId) return;
    try {
      setLoadingDocs(true);
      const res = await documentAPI.get("/" + selectedCustomerId);
      setDocuments(res.data);
    } catch (err) {
      console.error("Failed to load documents:", err);
    } finally {
      setLoadingDocs(false);
    }
  };

  const handleCustomerChange = (e) => {
    const id = e.target.value;
    setSelectedCustomerId(id);
    const cust = customers.find((c) => c._id === id);
    setSelectedCustomer(cust || null);
    setDocuments([]);
  };

  const deleteDocument = async (id) => {
    if (!window.confirm("Delete this document?")) return;
    try {
      await documentAPI.delete("/" + id);
      loadDocuments();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const getStatusBadge = (doc) => {
    return "bg-green-100 text-green-700";
  };

  const REQUIRED_DOCS = [
    "ID Proof",
    "Lease Copy",
    "Address Proof",
    "Rental Agreement",
  ];

  const uploadedNames = documents.map((d) =>
    d.documentName.trim().toLowerCase()
  );

  const missingDocs = REQUIRED_DOCS.filter(
    (req) => !uploadedNames.includes(req.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Customer Selector */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">Select Customer</h2>
        {loadingCustomers ? (
          <div className="h-10 bg-gray-100 rounded-lg animate-pulse w-full" />
        ) : customers.length === 0 ? (
          <p className="text-gray-500">
            No customers found. Add a customer first.
          </p>
        ) : (
          <select
            value={selectedCustomerId}
            onChange={handleCustomerChange}
            className="w-full border border-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          >
            {customers.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} — {c.from} → {c.to} ({c.status})
              </option>
            ))}
          </select>
        )}

        {/* Customer Info Strip */}
        {selectedCustomer && (
          <div className="mt-4 flex flex-wrap gap-3">
            <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-700">
              📍 {selectedCustomer.from} → {selectedCustomer.to}
            </span>
            <span className={`text-sm px-3 py-1 rounded-full font-medium ${
              selectedCustomer.aiRisk === "High"
                ? "bg-red-100 text-red-700"
                : selectedCustomer.aiRisk === "Medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}>
              {selectedCustomer.aiRisk} Risk
            </span>
            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              {selectedCustomer.uploadedDocCount ?? documents.length}/
              {selectedCustomer.requiredDocCount ?? 4} Documents
            </span>
            {selectedCustomer.docCompleteness !== undefined && (
              <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                selectedCustomer.docCompleteness === 100
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
              }`}>
                {selectedCustomer.docCompleteness}% Complete
              </span>
            )}
          </div>
        )}
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">
            Uploaded Documents
            {selectedCustomer && (
              <span className="text-gray-500 font-normal text-lg ml-2">
                — {selectedCustomer.name}
              </span>
            )}
          </h2>

          <button
            onClick={() => setShowUpload(true)}
            disabled={!selectedCustomerId}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            + Upload Document
          </button>
        </div>

        {loadingDocs ? (
          <div className="flex items-center justify-center h-32">
            <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3 text-gray-600 font-semibold">
                  Document
                </th>
                <th className="text-left p-3 text-gray-600 font-semibold">
                  Status
                </th>
                <th className="text-left p-3 text-gray-600 font-semibold">
                  Uploaded By
                </th>
                <th className="text-left p-3 text-gray-600 font-semibold">
                  Date
                </th>
                <th className="text-left p-3 text-gray-600 font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {documents.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-10 text-gray-400"
                  >
                    No documents uploaded yet for this customer.
                  </td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc._id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">{doc.documentName}</td>
                    <td className="p-3">
                      <span className={`text-sm px-2 py-1 rounded-full ${getStatusBadge(doc)}`}>
                        {doc.status || "Uploaded"}
                      </span>
                    </td>
                    <td className="p-3 text-gray-600">
                      {doc.uploadedBy}
                    </td>
                    <td className="p-3 text-gray-500 text-sm">
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      <button
                        className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded-lg text-sm transition"
                        onClick={() => deleteDocument(doc._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Missing Documents Checklist */}
      {selectedCustomer && !loadingDocs && (
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold mb-4">Required Documents Checklist</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {REQUIRED_DOCS.map((doc) => {
              const uploaded = uploadedNames.includes(
                doc.toLowerCase()
              );
              return (
                <div
                  key={doc}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${
                    uploaded
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <span className="text-lg">
                    {uploaded ? "✅" : "❌"}
                  </span>
                  <span
                    className={`font-medium ${
                      uploaded ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {doc}
                  </span>
                  {!uploaded && (
                    <span className="ml-auto text-xs text-red-500">
                      Missing
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {missingDocs.length === 0 && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3 text-green-700 font-medium text-center">
              ✅ All required documents uploaded!
            </div>
          )}
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && selectedCustomerId && (
        <UploadDocumentModal
          customerId={selectedCustomerId}
          customerName={selectedCustomer?.name}
          onClose={() => {
            setShowUpload(false);
            loadDocuments();
            loadCustomers(); // Refresh to get updated risk
          }}
        />
      )}
    </div>
  );
}

export default DocumentTable;