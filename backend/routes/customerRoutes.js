const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");

const {
  getCustomers,
  getDashboardStats,
  addCustomer,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");

// All customer routes are JWT-protected
router.get("/stats", protect, getDashboardStats);
router.get("/", protect, getCustomers);
router.post("/", protect, addCustomer);
router.put("/:id", protect, updateCustomer);
router.delete("/:id", protect, deleteCustomer);

module.exports = router;