const mongoose = require("mongoose");

const apartmentSchema = new mongoose.Schema(
  {
    apartmentName: {
      type: String,
      required: true,
    },

    building: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    manager: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Apartment",
  apartmentSchema
);