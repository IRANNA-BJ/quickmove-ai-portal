const Apartment = require("../models/Apartment");

const {
  createNotification,
} = require("./notificationController");

// GET All Apartments
const getApartments = async (req, res) => {
  try {
    const apartments = await Apartment.find().sort({
      createdAt: -1,
    });

    res.status(200).json(apartments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD Apartment
const addApartment = async (req, res) => {
  try {
    const apartment = new Apartment(req.body);

    const savedApartment = await apartment.save();

    await createNotification(
      "Apartment Added",
      `${savedApartment.apartmentName} added successfully.`,
      "success"
    );

    res.status(201).json(savedApartment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE Apartment
const updateApartment = async (req, res) => {
  try {
    const updatedApartment =
      await Apartment.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedApartment) {
      return res.status(404).json({
        message: "Apartment not found",
      });
    }

    await createNotification(
      "Apartment Updated",
      `${updatedApartment.apartmentName} updated.`,
      "info"
    );

    res.status(200).json(updatedApartment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE Apartment
const deleteApartment = async (req, res) => {
  try {
    const deletedApartment =
      await Apartment.findByIdAndDelete(req.params.id);

    if (!deletedApartment) {
      return res.status(404).json({
        message: "Apartment not found",
      });
    }

    await createNotification(
      "Apartment Deleted",
      `${deletedApartment.apartmentName} deleted.`,
      "warning"
    );

    res.status(200).json({
      message: "Apartment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getApartments,
  addApartment,
  updateApartment,
  deleteApartment,
};