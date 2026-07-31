const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");

const {
  getApartments,
  addApartment,
  updateApartment,
  deleteApartment,
} = require("../controllers/apartmentController");

// All apartment routes are JWT-protected
router.get("/", protect, getApartments);
router.post("/", protect, addApartment);
router.put("/:id", protect, updateApartment);
router.delete("/:id", protect, deleteApartment);

module.exports = router;