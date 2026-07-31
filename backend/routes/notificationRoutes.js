const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");

const {
  getNotifications,
  markAsRead,
} = require("../controllers/notificationController");

// All notification routes are JWT-protected
router.get("/", protect, getNotifications);
router.put("/:id", protect, markAsRead);

module.exports = router;