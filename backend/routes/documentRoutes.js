const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
  uploadDocument,
  getDocuments,
  deleteDocument,
} = require("../controllers/documentController");

// All document routes are JWT-protected
router.post("/upload/:customerId", protect, upload.single("file"), uploadDocument);
router.get("/:customerId", protect, getDocuments);
router.delete("/:id", protect, deleteDocument);

module.exports = router;