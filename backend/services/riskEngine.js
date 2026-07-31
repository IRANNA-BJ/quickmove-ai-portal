/* ================================================================
   QuickMove AI — Risk Engine (Enhanced)
   Also exports: recalculateCustomerRisk (helper used by both
   customerController and documentController without circular deps)
   ================================================================ */

const REQUIRED_DOCS = [
  "ID Proof",
  "Lease Copy",
  "Address Proof",
  "Rental Agreement",
];

const REQUIRED_DOC_COUNT = REQUIRED_DOCS.length; // 4

const calculateRisk = (customer, uploadedDocCount = 0) => {
  let score = 0;
  const recommendations = [];
  const reasons = [];

  // ─── Rule 1: Move Date Urgency ───────────────────────────
  const today = new Date();
  const moveDate = new Date(customer.moveDate);
  const diffTime = moveDate - today;
  const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (daysLeft <= 3) {
    score += 40;
    recommendations.push("Move date is extremely close — escalate immediately.");
    reasons.push(`Move in ${daysLeft <= 0 ? "0" : daysLeft} day(s)`);
  } else if (daysLeft <= 7) {
    score += 25;
    recommendations.push("Move date is within 7 days — begin final preparations.");
    reasons.push(`Move in ${daysLeft} day(s)`);
  } else if (daysLeft <= 14) {
    score += 10;
    recommendations.push("Move approaching — confirm all arrangements.");
    reasons.push(`Move in ${daysLeft} day(s)`);
  }

  // ─── Rule 2: Apartment Assignment ────────────────────────
  if (!customer.apartmentAssigned) {
    score += 25;
    recommendations.push("Assign apartment immediately.");
    reasons.push("No apartment assigned");
  }

  // ─── Rule 3: Document Completeness (Count-Based) ─────────
  const safeUploadedCount = Math.min(uploadedDocCount, REQUIRED_DOC_COUNT);
  const completenessPercent = Math.round(
    (safeUploadedCount / REQUIRED_DOC_COUNT) * 100
  );
  const missingDocCount = REQUIRED_DOC_COUNT - safeUploadedCount;

  if (completenessPercent === 0) {
    score += 30;
    recommendations.push(
      `Collect all required documents: ${REQUIRED_DOCS.join(", ")}.`
    );
    reasons.push("No documents uploaded (0/4)");
  } else if (completenessPercent < 50) {
    score += 20;
    recommendations.push(
      `Only ${safeUploadedCount}/${REQUIRED_DOC_COUNT} documents uploaded. Collect remaining ${missingDocCount}.`
    );
    reasons.push(`${safeUploadedCount}/4 documents uploaded`);
  } else if (completenessPercent < 100) {
    score += 10;
    recommendations.push(
      `${safeUploadedCount}/${REQUIRED_DOC_COUNT} documents uploaded. Collect remaining ${missingDocCount} to complete.`
    );
    reasons.push(`${safeUploadedCount}/4 documents uploaded`);
  } else {
    recommendations.push("All required documents are on file.");
    reasons.push("All 4 documents uploaded");
  }

  // ─── Rule 4: Customer Status ─────────────────────────────
  if (customer.status === "Pending") {
    score += 15;
    recommendations.push("Start relocation process.");
    reasons.push("Status still Pending");
  } else if (customer.status === "In Progress") {
    score += 5;
    recommendations.push("Continue monitoring relocation progress.");
  }

  // ─── Determine Risk Level ─────────────────────────────────
  let aiRisk = "Low";
  if (score >= 70) {
    aiRisk = "High";
  } else if (score >= 35) {
    aiRisk = "Medium";
  }

  // ─── Determine Priority ───────────────────────────────────
  let priority = "Low";
  if (score >= 85) {
    priority = "Critical";
  } else if (score >= 70) {
    priority = "High";
  } else if (score >= 35) {
    priority = "Medium";
  }

  // ─── Determine Document Status Label ──────────────────────
  let documentStatus = "Missing";
  if (completenessPercent === 100) {
    documentStatus = "Complete";
  } else if (completenessPercent > 0) {
    documentStatus = "Partial";
  }

  return {
    riskScore: score,
    aiRisk,
    priority,
    recommendation: recommendations.join(" "),
    reason: reasons.join(". "),
    docCompleteness: completenessPercent,
    uploadedDocCount: safeUploadedCount,
    requiredDocCount: REQUIRED_DOC_COUNT,
    documents: documentStatus,
  };
};

/* ================================================================
   recalculateCustomerRisk — shared helper
   Exported here (not from a controller) to avoid circular deps
   between customerController ↔ documentController
================================================================ */
const recalculateCustomerRisk = async (customerId, customerData) => {
  // Lazy-require to avoid circular dependency at module load time
  const Document = require("../models/Document");
  const Customer = require("../models/Customer");

  const uploadedDocCount = await Document.countDocuments({ customerId });
  const riskResult = calculateRisk(customerData, uploadedDocCount);

  await Customer.findByIdAndUpdate(customerId, {
    riskScore: riskResult.riskScore,
    aiRisk: riskResult.aiRisk,
    priority: riskResult.priority,
    recommendation: riskResult.recommendation,
    reason: riskResult.reason,
    docCompleteness: riskResult.docCompleteness,
    documents: riskResult.documents,
    uploadedDocCount: riskResult.uploadedDocCount,
    requiredDocCount: riskResult.requiredDocCount,
  });

  return riskResult;
};

module.exports = { calculateRisk, recalculateCustomerRisk, REQUIRED_DOCS, REQUIRED_DOC_COUNT };