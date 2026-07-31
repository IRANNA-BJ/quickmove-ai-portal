import { useState } from "react";
import documentAPI from "../../api/documentApi";

const SUGGESTED_DOCS = [
  "ID Proof",
  "Lease Copy",
  "Address Proof",
  "Rental Agreement",
];

function UploadDocumentModal({ customerId, customerName, onClose }) {
  const [documentName, setDocumentName] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const uploadDocument = async () => {
    if (!documentName.trim()) {
      setError("Please enter a document name.");
      return;
    }
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("documentName", documentName.trim());
    formData.append("file", file);

    try {
      setLoading(true);
      setError("");
      await documentAPI.post("/upload/" + customerId, formData);
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message || "Upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-2xl w-[520px] shadow-2xl">

        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Upload Document</h2>
            {customerName && (
              <p className="text-gray-500 text-sm mt-1">
                For: <span className="font-medium text-blue-600">{customerName}</span>
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 text-2xl font-bold"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Quick Select Required Docs */}
        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-2">
            Quick select required document:
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_DOCS.map((doc) => (
              <button
                key={doc}
                onClick={() => setDocumentName(doc)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${
                  documentName === doc
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400"
                }`}
              >
                {doc}
              </button>
            ))}
          </div>
        </div>

        <input
          placeholder="Document Name (e.g. ID Proof)"
          value={documentName}
          className="border border-gray-200 rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setDocumentName(e.target.value)}
        />

        <div className="border-2 border-dashed border-gray-200 rounded-xl p-5 mb-6 text-center">
          {file ? (
            <div>
              <p className="text-green-700 font-medium">✅ {file.name}</p>
              <p className="text-gray-400 text-sm mt-1">
                {(file.size / 1024).toFixed(1)} KB
              </p>
              <button
                onClick={() => setFile(null)}
                className="text-xs text-red-500 mt-2 underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <>
              <p className="text-gray-400 mb-2 text-sm">
                Click to select or drag & drop a file
              </p>
              <input
                type="file"
                className="w-full cursor-pointer text-sm text-gray-600"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-5 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>

          <button
            onClick={uploadDocument}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Uploading…
              </>
            ) : (
              "Upload"
            )}
          </button>
        </div>

      </div>
    </div>
  );
}

export default UploadDocumentModal;