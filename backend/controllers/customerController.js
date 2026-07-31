const Customer = require("../models/Customer");
const Document = require("../models/Document");

const {
  createNotification,
} = require("./notificationController");

const {
  calculateRisk,
  recalculateCustomerRisk,
} = require("../services/riskEngine");



// ==============================
// GET ALL CUSTOMERS
// ==============================
const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({
      createdAt: -1,
    });

    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// GET DASHBOARD STATS (NEW — Tier 1)
// ==============================
const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(today.getDate() + 7);

    const [
      highRisk,
      mediumRisk,
      lowRisk,
      totalCustomers,
      missingDocs,
      upcomingMoves,
      completed,
      inProgress,
      pending,
    ] = await Promise.all([
      Customer.countDocuments({ aiRisk: "High" }),
      Customer.countDocuments({ aiRisk: "Medium" }),
      Customer.countDocuments({ aiRisk: "Low" }),
      Customer.countDocuments({}),
      Customer.countDocuments({ documents: { $ne: "Complete" } }),
      Customer.countDocuments({
        moveDate: { $gte: today, $lte: sevenDaysFromNow },
        status: { $ne: "Completed" },
      }),
      Customer.countDocuments({ status: "Completed" }),
      Customer.countDocuments({ status: "In Progress" }),
      Customer.countDocuments({ status: "Pending" }),
    ]);

    // AI Alerts = High risk + customers with moves in 3 days
    const threeDaysFromNow = new Date();
    threeDaysFromNow.setDate(today.getDate() + 3);
    const urgentMoves = await Customer.countDocuments({
      moveDate: { $gte: today, $lte: threeDaysFromNow },
      status: { $ne: "Completed" },
    });
    const aiAlerts = highRisk + urgentMoves;

    // Top high-risk customers for insights
    const topHighRisk = await Customer.find({ aiRisk: "High" })
      .sort({ riskScore: -1 })
      .limit(5)
      .select("name riskScore recommendation reason priority moveDate");

    // Upcoming moves (next 7 days)
    const upcomingMovesList = await Customer.find({
      moveDate: { $gte: today, $lte: sevenDaysFromNow },
      status: { $ne: "Completed" },
    })
      .sort({ moveDate: 1 })
      .limit(5)
      .select("name moveDate from to aiRisk");

    res.status(200).json({
      highRisk,
      mediumRisk,
      lowRisk,
      aiAlerts,
      totalCustomers,
      missingDocs,
      upcomingMoves,
      completed,
      inProgress,
      pending,
      topHighRisk,
      upcomingMovesList,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// ADD CUSTOMER
// ==============================
const addCustomer = async (req, res) => {
  try {
    // New customer starts with 0 documents
    const initialRisk = calculateRisk(req.body, 0);

    const customer = new Customer({
      ...req.body,
      riskScore: initialRisk.riskScore,
      aiRisk: initialRisk.aiRisk,
      priority: initialRisk.priority,
      recommendation: initialRisk.recommendation,
      reason: initialRisk.reason,
      docCompleteness: initialRisk.docCompleteness,
      documents: initialRisk.documents,
      uploadedDocCount: 0,
      requiredDocCount: initialRisk.requiredDocCount,
    });

    const savedCustomer = await customer.save();

    // Customer Added Notification
    await createNotification(
      "✅ New Customer Added",
      `${savedCustomer.name} — ${savedCustomer.from} → ${savedCustomer.to} registered.`,
      "success"
    );

    // Risk-based Notification
    if (savedCustomer.aiRisk === "High") {
      await createNotification(
        "🔴 High Risk Alert",
        `${savedCustomer.name} is HIGH risk (Score: ${savedCustomer.riskScore}). ${savedCustomer.recommendation}`,
        "warning"
      );
    } else if (savedCustomer.aiRisk === "Medium") {
      await createNotification(
        "🟡 Medium Risk",
        `${savedCustomer.name} is MEDIUM risk. ${savedCustomer.recommendation}`,
        "info"
      );
    }

    // Missing Documents Notification
    if (savedCustomer.docCompleteness < 50) {
      await createNotification(
        "⚠️ Missing Documents",
        `${savedCustomer.name} has ${savedCustomer.uploadedDocCount}/${savedCustomer.requiredDocCount} documents. Please collect missing documents.`,
        "warning"
      );
    }

    // Upcoming Move Notification
    const today = new Date();
    const moveDate = new Date(savedCustomer.moveDate);
    const daysLeft = Math.ceil(
      (moveDate - today) / (1000 * 60 * 60 * 24)
    );
    if (daysLeft <= 7 && daysLeft >= 0) {
      await createNotification(
        "📅 Upcoming Move",
        `${savedCustomer.name} is moving in ${daysLeft} day(s) on ${moveDate.toDateString()}.`,
        "info"
      );
    }

    res.status(201).json(savedCustomer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// UPDATE CUSTOMER
// ==============================
const updateCustomer = async (req, res) => {
  try {
    // Get current document count
    const uploadedDocCount = await Document.countDocuments({
      customerId: req.params.id,
    });

    const riskResult = calculateRisk(req.body, uploadedDocCount);

    const updateData = {
      ...req.body,
      riskScore: riskResult.riskScore,
      aiRisk: riskResult.aiRisk,
      priority: riskResult.priority,
      recommendation: riskResult.recommendation,
      reason: riskResult.reason,
      docCompleteness: riskResult.docCompleteness,
      documents: riskResult.documents,
      uploadedDocCount,
      requiredDocCount: riskResult.requiredDocCount,
    };

    const updatedCustomer =
      await Customer.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedCustomer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    // Customer Updated Notification
    await createNotification(
      "✏️ Customer Updated",
      `${updatedCustomer.name} details updated. Risk: ${updatedCustomer.aiRisk}.`,
      "info"
    );

    // High Risk Notification on Update
    if (updatedCustomer.aiRisk === "High") {
      await createNotification(
        "🔴 High Risk Alert",
        `${updatedCustomer.name} is HIGH risk (Score: ${updatedCustomer.riskScore}). ${updatedCustomer.recommendation}`,
        "warning"
      );
    }

    res.status(200).json(updatedCustomer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// DELETE CUSTOMER
// ==============================
const deleteCustomer = async (req, res) => {
  try {
    const deletedCustomer =
      await Customer.findByIdAndDelete(req.params.id);

    if (!deletedCustomer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    // Also delete all documents for this customer
    await Document.deleteMany({
      customerId: req.params.id,
    });

    await createNotification(
      "🗑️ Customer Deleted",
      `${deletedCustomer.name} relocation record removed.`,
      "warning"
    );

    res.status(200).json({
      message: "Customer deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getCustomers,
  getDashboardStats,
  addCustomer,
  updateCustomer,
  deleteCustomer,
};