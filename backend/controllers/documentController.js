const Document = require("../models/Document");
const Customer = require("../models/Customer");

const {
  createNotification,
} = require("./notificationController");

const {
  recalculateCustomerRisk,
} = require("../services/riskEngine");


// ==============================
// Upload Document
// ==============================
const uploadDocument = async (req, res) => {
  try {
    console.log("========== DOCUMENT UPLOAD ==========");
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("PARAMS:", req.params);

    if (!req.body) {
      return res.status(400).json({
        message: "Body not received",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "File not received",
      });
    }

    if (!req.body.documentName) {
      return res.status(400).json({
        message: "Document Name is required",
      });
    }

    const document = new Document({
      customerId: req.params.customerId,
      documentName: req.body.documentName,
      fileName: req.file.filename,
      filePath: req.file.path,
      uploadedBy: "Admin",
    });

    const savedDocument = await document.save();

    // Recalculate risk for this customer
    const customer = await Customer.findById(
      req.params.customerId
    );

    let riskResult = null;
    if (customer) {
      riskResult = await recalculateCustomerRisk(
        req.params.customerId,
        customer
      );
    }

    // Upload Notification
    await createNotification(
      "📄 Document Uploaded",
      `${req.body.documentName} uploaded for ${customer?.name || "customer"}.`,
      "success"
    );

    // If documents now complete, celebrate
    if (riskResult && riskResult.docCompleteness === 100) {
      await createNotification(
        "✅ Documents Complete",
        `All required documents for ${customer?.name} have been uploaded (${riskResult.uploadedDocCount}/${riskResult.requiredDocCount}).`,
        "success"
      );
    }

    // If still missing docs, remind
    if (
      riskResult &&
      riskResult.docCompleteness > 0 &&
      riskResult.docCompleteness < 100
    ) {
      const missing =
        riskResult.requiredDocCount - riskResult.uploadedDocCount;
      await createNotification(
        "⚠️ Missing Documents",
        `${customer?.name} still needs ${missing} more document(s) (${riskResult.uploadedDocCount}/${riskResult.requiredDocCount} uploaded).`,
        "warning"
      );
    }

    res.status(201).json({
      ...savedDocument.toObject(),
      riskUpdated: riskResult !== null,
      newRisk: riskResult?.aiRisk,
      docCompleteness: riskResult?.docCompleteness,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// Get Documents
// ==============================
const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      customerId: req.params.customerId,
    }).sort({ createdAt: -1 });

    res.json(documents);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// Delete Document
// ==============================
const deleteDocument = async (req, res) => {
  try {
    const document =
      await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    // Recalculate risk for this customer after deletion
    const customer = await Customer.findById(
      document.customerId
    );

    if (customer) {
      await recalculateCustomerRisk(
        document.customerId,
        customer
      );
    }

    await createNotification(
      "🗑️ Document Deleted",
      `${document.documentName} deleted for ${customer?.name || "customer"}.`,
      "warning"
    );

    res.json({
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  uploadDocument,
  getDocuments,
  deleteDocument,
};