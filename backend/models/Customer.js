const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    // Customer Details
    name: {
      type: String,
      required: true,
    },

    from: {
      type: String,
      required: true,
    },

    to: {
      type: String,
      required: true,
    },

    assigned: {
      type: String,
      required: true,
    },

    // Move Information
    moveDate: {
      type: Date,
      required: true,
    },

    apartmentAssigned: {
      type: Boolean,
      default: false,
    },

    documents: {
      type: String,
      enum: ["Complete", "Missing", "Partial"],
      default: "Missing",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "In Progress",
        "Completed",
      ],
      default: "Pending",
    },

    // AI Fields
    aiRisk: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },

    riskScore: {
      type: Number,
      default: 0,
    },

    recommendation: {
      type: String,
      default: "",
    },

    // Enhanced AI Fields (Tier 3)
    docCompleteness: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    priority: {
      type: String,
      enum: ["Critical", "High", "Medium", "Low"],
      default: "Low",
    },

    reason: {
      type: String,
      default: "",
    },

    uploadedDocCount: {
      type: Number,
      default: 0,
    },

    requiredDocCount: {
      type: Number,
      default: 4,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Customer",
  customerSchema
);